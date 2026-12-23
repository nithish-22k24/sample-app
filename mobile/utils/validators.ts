export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

export function validatePassword(password: string): string | null {
  if (!password || password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  return null;
}

export function validateLoginForm(email: string, password: string): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }
  const pwdError = validatePassword(password);
  if (pwdError) {
    errors.password = pwdError;
  }
  return errors;
}

export function validateRegisterForm(
  name: string,
  email: string,
  phone: string,
  password: string
): Record<string, string> {
  const errors = validateLoginForm(email, password);
  if (name.trim().length < 2) {
    errors.name = 'Enter your full name (min 2 characters).';
  }
  if (!isValidPhone(phone)) {
    errors.phone = 'Enter a valid 10–13 digit phone number.';
  }
  return errors;
}
