// Simple reusable validation helpers used by controlled forms.

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

export function isRequired(value) {
  return value !== undefined && value !== null && value.toString().trim().length > 0;
}
