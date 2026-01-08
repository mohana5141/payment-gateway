// VPA validation
function isValidVPA(vpa) {
  const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
  return regex.test(vpa);
}

// Luhn Algorithm
function isValidCardNumber(number) {
  const clean = number.replace(/[\s-]/g, "");
  if (!/^\d{13,19}$/.test(clean)) return false;

  let sum = 0;
  let alternate = false;

  for (let i = clean.length - 1; i >= 0; i--) {
    let n = parseInt(clean[i]);
    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alternate = !alternate;
  }

  return sum % 10 === 0;
}

// Card Network Detection
function detectCardNetwork(number) {
  const n = number.replace(/[\s-]/g, "");

  if (n.startsWith("4")) return "visa";
  if (/^5[1-5]/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  if (/^(60|65|8[1-9])/.test(n)) return "rupay";
  return "unknown";
}

// Expiry validation
function isValidExpiry(month, year) {
  month = parseInt(month);
  year = parseInt(year.length === 2 ? "20" + year : year);

  if (month < 1 || month > 12) return false;

  const now = new Date();
  const expiry = new Date(year, month);

  return expiry >= new Date(now.getFullYear(), now.getMonth());
}

module.exports = {
  isValidVPA,
  isValidCardNumber,
  detectCardNetwork,
  isValidExpiry
};
