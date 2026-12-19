// A WhatsApp message may only go to a number saved on the lead.
export const phoneDigits = (phone: string | null | undefined) => (phone ?? '').replace(/\D/g, '').replace(/^00/, '');

export function phoneMatchesStored(target: string | null | undefined, stored: (string | null | undefined)[]): boolean {
  const wanted = phoneDigits(target);
  if (wanted.length < 7) return false;
  const local = wanted.replace(/^0+/, '');
  return stored.map(phoneDigits).filter(Boolean).some((saved) => {
    if (saved === wanted) return true;
    const savedLocal = saved.replace(/^0+/, '');
    // Same number written with and without the country code.
    return savedLocal.length >= 9 && local.length >= 9 && (savedLocal.endsWith(local) || local.endsWith(savedLocal));
  });
}
