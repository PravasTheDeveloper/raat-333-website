const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** 12 -> "১২"; pad adds leading zeros: toBn(7, 2) -> "০৭" */
export function toBn(value: number, pad = 0): string {
  return String(value)
    .padStart(pad, "0")
    .replace(/\d/g, (digit) => BN_DIGITS[Number(digit)]);
}
