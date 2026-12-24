// No I, O, 0 or 1: they are easily misread. 32 symbols, so `byte % 32` is unbiased.
const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateRedeemCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return "SN-" + Array.from(bytes, (b) => CHARS[b % CHARS.length]).join("");
}
