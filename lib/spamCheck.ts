// Quick checks on form entries, based on the junk seen in the enquiries sheet:
// random-letter names, Gmail addresses broken up with dots, test domains and mistyped domains.

const TYPO_DOMAINS: Record<string, string> = {
  'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.cm': 'gmail.com', 'gmail.in': 'gmail.com', 'gmial.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmai.com': 'gmail.com',
  'hotmail.con': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.co': 'hotmail.co.uk', 'yahoo.con': 'yahoo.com', 'yahoo.co': 'yahoo.co.uk', 'outlook.con': 'outlook.com', 'icloud.con': 'icloud.com',
};
const JUNK_DOMAINS = /(^|\.)(example\.(com|org|net)|test\.com|mailinator\.com|guerrillamail\.com|10minutemail\.com|tempmail\.\w+|temp-mail\.\w+|yopmail\.com|trashmail\.com|sharklasers\.com)$/;

/** Returns a message to show the person, or null when the address looks fine. */
export function emailProblem(email: string): string | null {
  const at = email.lastIndexOf('@');
  const local = email.slice(0, at).toLowerCase();
  const domain = email.slice(at + 1).toLowerCase();
  if (TYPO_DOMAINS[domain]) return `Did you mean ${local}@${TYPO_DOMAINS[domain]}? Please check your email address.`;
  if (JUNK_DOMAINS.test(domain)) return 'Please use your own email address.';
  // Gmail ignores dots, so bots add them to make one inbox look like many.
  if (/^(gmail|googlemail)\.com$/.test(domain) && (local.match(/\./g) ?? []).length >= 4) return 'Please enter your email address without the extra dots.';
  return null;
}

/** Catches names such as "xQhTzLwPbR". Ordinary names from any language should pass. */
export function looksRandom(name: string): boolean {
  return name.split(/\s+/).some((word) => {
    if (word.length < 8 || !/^[A-Za-z]+$/.test(word)) return false;
    const flips = (word.match(/[a-z][A-Z]/g) ?? []).length;
    return flips >= 2 || /[bcdfghjklmnpqrstvwxz]{7,}/i.test(word);
  });
}
