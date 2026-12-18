/** The zero-padded counter that numbers rows and section counts: 1 → "01". */
export const twoDigits = (n: number) => String(n).padStart(2, '0');
