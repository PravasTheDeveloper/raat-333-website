const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** 12 -> "১২"; pad adds leading zeros: toBn(7, 2) -> "০৭" */
export function toBn(value: number, pad = 0): string {
  return String(value)
    .padStart(pad, "0")
    .replace(/\d/g, (digit) => BN_DIGITS[Number(digit)]);
}

const releaseDay = new Intl.DateTimeFormat("bn-BD", {
  day: "numeric",
  month: "long",
  timeZone: "Asia/Dhaka",
});

/** "2027-01-02T21:00:00+06:00" -> "২ জানুয়ারি", in Dhaka time. */
export function formatReleaseDay(iso: string): string {
  return releaseDay.format(new Date(iso));
}
