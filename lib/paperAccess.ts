export const ACCESS_COOKIE = 'paper-access';
export const ACCESS_VALUE = 'granted-v1';
export const ACCESS_DAYS = 180;

/** Only our own PDF file names are accepted, so the form can never send anyone off-site. */
export function safePaper(value: string | null | undefined): string | null {
  return value && /^[a-z0-9-]{1,80}\.pdf$/.test(value) ? value : null;
}
