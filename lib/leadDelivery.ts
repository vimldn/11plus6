// Sends a lead to the Google Apps Script web app that writes the enquiries sheet.
// Set APPS_SCRIPT_URL in Vercel to point it somewhere else.
export const APPS_SCRIPT_URL =
  process.env.APPS_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbwO8YZyJF4yngUnNT0ZZlnt2ZQdLevpQ4mTdgBvQPBjv4LXVHhpZjLkXGJaHo7_KzbN/exec';

/** Personal details never go into the logs; only the failure type does. */
export async function deliverLead(payload: Record<string, unknown>): Promise<boolean> {
  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
    const text = await response.text();
    // Apps Script answers 200 with an HTML error page when the script itself fails.
    const failed = !response.ok || /<title>\s*(error|sign in|page not found)/i.test(text) || /"(?:ok|success)"\s*:\s*false|"(?:status|result)"\s*:\s*"error"/i.test(text);
    if (failed) console.error('[lead] Delivery failed', { status: response.status, type: response.headers.get('content-type') });
    return !failed;
  } catch {
    console.error('[lead] Delivery unavailable');
    return false;
  }
}
