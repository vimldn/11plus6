import { NextResponse } from 'next/server';
import { ACCESS_COOKIE, ACCESS_DAYS, ACCESS_VALUE, safePaper } from '@/lib/paperAccess';
import { deliverLead } from '@/lib/leadDelivery';
import { emailProblem, looksRandom } from '@/lib/spamCheck';

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = (await req.json()) ?? {}; } catch { return NextResponse.json({ error: 'Please try again.' }, { status: 400 }); }

  // Hidden field that people never see. Automated form fillers complete it.
  if (body.website) return NextResponse.json({ error: 'Please try again.' }, { status: 400 });

  const name = String(body.name || '').trim().replace(/\s+/g, ' ').slice(0, 100);
  const email = String(body.email || '').trim().toLowerCase().slice(0, 254);
  const paper = safePaper(String(body.paper || ''));
  if (name.length < 2 || /https?:|[<>]/i.test(name)) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  if (looksRandom(name)) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  const problem = emailProblem(email);
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });
  // People take longer than two seconds to fill this in. Bots do not.
  if (typeof body.elapsed === 'number' && body.elapsed < 2000) return NextResponse.json({ error: 'Please try again.' }, { status: 400 });

  const requestedUpdates = body.updates === true;
  const delivered = await deliverLead({
    email,
    parentName: name,
    childName: name, // The existing sheet reads its name column from this field.
    targetSchool: '',
    phone: '',
    childYear: '',
    // The sheet stores this column but not the notes, so the email choice is recorded here.
    source: `paper-access | emails: ${requestedUpdates ? 'YES' : 'NO'} | ${paper || 'no paper'}`.slice(0, 100),
    notes: `Paper: ${paper || 'not specified'}. Marketing emails: ${requestedUpdates ? 'YES, opted in' : 'NO, access only'}.`,
    requestedUpdates,
  });
  if (!delivered) return NextResponse.json({ error: 'We could not save your details just now. Please try again in a moment.' }, { status: 502 });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ACCESS_COOKIE, ACCESS_VALUE, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: ACCESS_DAYS * 86400 });
  return res;
}
