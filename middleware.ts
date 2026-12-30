import { NextResponse, type NextRequest } from 'next/server';
import { ACCESS_COOKIE, ACCESS_VALUE } from '@/lib/paperAccess';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/tutors' || pathname.startsWith('/tutors/')) {
    return new NextResponse(
      '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page removed</title></head><body style="font-family:system-ui;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6"><h1>This page has been removed</h1><p>We no longer list tutors. You can still use our <a href="/papers">free 11+ papers</a>, <a href="/mock-exams">online mock exams</a> and <a href="/schools">school guides</a>.</p></body></html>',
      { status: 410, headers: { 'content-type': 'text/html; charset=utf-8' } },
    );
  }

  if (pathname.startsWith('/blog/')) {
    return new NextResponse(
      '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page removed</title></head><body style="font-family:system-ui;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6"><h1>This news post has been removed</h1><p>It covered an event that has passed. See <a href="/exam-dates">11 Plus exam dates for 2027</a> or <a href="/blog">all our guides</a>.</p></body></html>',
      { status: 410, headers: { 'content-type': 'text/html; charset=utf-8' } },
    );
  }

  // Our own practice PDFs open once a parent or carer has given their name and email.
  if (request.cookies.get(ACCESS_COOKIE)?.value === ACCESS_VALUE) {
    const open = NextResponse.next();
    open.headers.set('cache-control', 'private, no-store');
    open.headers.set('x-robots-tag', 'noindex');
    return open;
  }
  const url = request.nextUrl.clone();
  url.pathname = '/paper-access';
  url.search = '';
  url.searchParams.set('paper', pathname.split('/').pop() || '');
  const locked = NextResponse.redirect(url, 307);
  locked.headers.set('cache-control', 'no-store');
  return locked;
}

export const config = { matcher: [
  // Dated news posts removed on 30 December 2026.
  '/blog/skegness-2028-consultation-opens-november-2026',
  '/blog/churston-november-2026-school-tours',
  '/blog/heathfield-year-7-assessment-november-2026',
  '/blog/felsted-year-7-taster-days-november-2026',
  '/blog/secondary-school-deadline-31-october-2026',
  '/tutors', '/tutors/:path*', '/papers/:file(.*\\.pdf)'] };
