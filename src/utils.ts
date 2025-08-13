// Basic clamping into the low to high range given
function clamp(n: number, low: number, high: number) {
  return Math.max(Math.min(n, high), low);
}

// Linear interpolation algorithm with normalization to map a number n from its known range into a new range.
export function map(
  x: number, x0: number, x1: number, y0: number, y1: number
) {
  const newval = y0 + (x - x0) * (y1 - y0) / (x1 - x0)

  // Apply clamping in case value gets too large and exceeds target range
  if (y0 < y1) {
    return clamp(newval, y0, y1);
  } else {
    return clamp(newval, y1, y0);
  }
};

// Quick regex testing if the timestring is in the correct format
export function isValidTimeString(timeString: string) {
  // 12:43:22
  return /^\d{2}:\d{2}:\d{2}$/.test(timeString)
}
