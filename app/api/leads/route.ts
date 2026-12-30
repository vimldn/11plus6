import { NextResponse } from 'next/server';
import { deliverLead } from '@/lib/leadDelivery';
import { emailProblem, looksRandom } from '@/lib/spamCheck';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const source = String(body?.source || 'api-leads').trim().slice(0, 100);
    // Do not forward tutor forms that are still open in older browser tabs.
    if (/^(?:tutor-enquiry(?:-|$)|location-tutor-enquiry$)/i.test(source)) {
      return NextResponse.json({ error: 'Tutor enquiries are no longer available.' }, { status: 410 });
    }

    const payload = {
      email:        String(body?.email        || '').trim().slice(0, 254),
      parentName:   String(body?.parentName   || '').trim().slice(0, 100),
      // Preserve the existing Apps Script name field while exposing the correct parentName field.
      childName:    String(body?.childName    || body?.name || body?.parentName || '').trim().slice(0, 100),
      targetSchool: String(body?.targetSchool || body?.schoolId || '').trim().slice(0, 160),
      phone:        String(body?.phone        || '').trim().slice(0, 40),
      childYear:    String(body?.childYear    || '').trim().slice(0, 40),
      source,
      notes:        String(body?.notes        || '').trim().slice(0, 2000),
      requestedUpdates: body?.requestedUpdates === true,
    };

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return NextResponse.json({ error: 'A valid parent or carer email address is required.' }, { status: 400 });
    }
    const problem = emailProblem(payload.email) ?? (looksRandom(payload.parentName) || looksRandom(payload.childName) ? 'Please enter your name.' : null);
    if (problem) return NextResponse.json({ error: problem }, { status: 400 });
    if (!(await deliverLead(payload))) {
      return NextResponse.json({ error: 'Your enquiry could not be delivered. Please try again or email us.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}
