const STATIC_RATES_TO_INR = {
  INR: 1,
  USD: 83,
  EUR: 90,
  GBP: 105
};

export function convert(amount, from, to) {
  const f = String(from || "INR").toUpperCase();
  const t = String(to || "INR").toUpperCase();
  if (f === t) return amount;

  if (t !== "INR") {
    const toInr = convert(amount, f, "INR");
    return convert(toInr, "INR", t);
  }

  const rate = STATIC_RATES_TO_INR[f] || 1;
  return amount * rate;
}

