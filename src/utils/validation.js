export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSettingsForm(form = {}) {
  const errors = {};
  const fullName = typeof form.fullName === 'string' ? form.fullName : '';
  const email = typeof form.email === 'string' ? form.email : '';

  if (!fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}
