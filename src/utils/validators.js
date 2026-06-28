const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateUserForm(values) {
  const errors = {};
  const firstName = String(values?.firstName || '').trim();
  const lastName = String(values?.lastName || '').trim();
  const email = String(values?.email || '').trim();
  const department = String(values?.department || '').trim();

  if (!firstName) {
    errors.firstName = 'First name is required';
  } else if (firstName.length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  }

  if (!lastName) {
    errors.lastName = 'Last name is required';
  } else if (lastName.length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  }

  if (!email) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!department) {
    errors.department = 'Department is required';
  }

  return errors;
}

export function hasValidationErrors(errors) {
  return Object.keys(errors || {}).length > 0;
}
