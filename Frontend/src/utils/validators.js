/**
 * Form Validators
 */

export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isStrongPassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const re = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  return re.test(password);
};

export const isValidPhone = (phone) => {
  const cleaned = ('' + phone).replace(/\D/g, '');
  return cleaned.length >= 10 && cleaned.length <= 15;
};

export const validateLoginForm = (form) => {
  const errors = {};
  if (!form.email || !isValidEmail(form.email)) {
    errors.email = "Valid email is required";
  }
  if (!form.password) {
    errors.password = "Password is required";
  }
  return errors;
};

export const validateSignupForm = (form) => {
  const errors = {};
  if (!form.name || form.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!form.username || form.username.trim().length < 3) {
    errors.username = "Username must be at least 3 characters";
  }
  if (!form.email || !isValidEmail(form.email)) {
    errors.email = "Valid email is required";
  }
  if (!form.password || !isStrongPassword(form.password)) {
    errors.password = "Password must be at least 8 chars with 1 upper, 1 lower, and 1 number";
  }
  return errors;
};

export const validateLeadForm = (form) => {
  const errors = {};
  if (!form.name || form.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!form.email || !isValidEmail(form.email)) {
    errors.email = "Valid email is required";
  }
  if (form.phone && !isValidPhone(form.phone)) {
    errors.phone = "Provide a valid phone number";
  }
  return errors;
};
