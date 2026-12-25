// Validators return null (valid) or { key, vars } (a translation key + values).
export const isEmail = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());

export function required(value) {
  return String(value ?? "").trim() ? null : { key: "errors.required" };
}

export function validateName(value) {
  if (required(value)) return required(value);
  return value.trim().length < 2 ? { key: "errors.nameShort" } : null;
}

export function validateEmail(value) {
  if (required(value)) return required(value);
  return isEmail(value) ? null : { key: "errors.email" };
}

// At least 8 characters with a letter and a number.
export function validatePassword(value) {
  if (required(value)) return required(value);
  return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(value)
    ? null
    : { key: "errors.passwordWeak" };
}

export function validateConfirm(password, confirm) {
  if (required(confirm)) return required(confirm);
  return password === confirm ? null : { key: "errors.passwordMismatch" };
}

export function validateNumber(value, min, max) {
  if (required(value)) return required(value);
  const n = Number(value);
  if (!Number.isFinite(n)) return { key: "errors.number" };
  if (n < min || n > max) return { key: "errors.range", vars: { min, max } };
  return null;
}

export function validateChoice(value) {
  return value ? null : { key: "errors.choose" };
}

export function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

export function validateDate(value) {
  if (required(value)) return required(value);
  return value > todayISO() ? { key: "errors.futureDate" } : null;
}

// Removes empty entries so a form can check Object.keys(errors).length.
export function compact(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v));
}
