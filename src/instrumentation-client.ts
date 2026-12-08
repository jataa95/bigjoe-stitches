// Polyfills for older iPhones (iOS Safari < 15.4), which Next.js's runtime would otherwise break on.
function at<T>(this: ArrayLike<T>, index: number) {
  const n = Math.trunc(index) || 0;
  const i = n < 0 ? this.length + n : n;
  return i < 0 || i >= this.length ? undefined : this[i];
}

for (const proto of [Array.prototype, String.prototype] as object[]) {
  if (!("at" in proto)) {
    Object.defineProperty(proto, "at", { value: at, writable: true, configurable: true });
  }
}
