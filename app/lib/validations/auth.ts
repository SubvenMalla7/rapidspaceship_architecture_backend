// Function to validate email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = {
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[!@#$%^&*(),.?":{}|<>]/,
};

// Function to validate email
export function validateEmail(email: string) {
  return emailRegex.test(email);
}

// Function to validate password strength
export function validatePassword(password: string) {
  if (password.length < 8) return "Password must be at least 8 characters long";
  if (!passwordRegex.uppercase.test(password))
    return "Password must contain at least one uppercase letter";
  if (!passwordRegex.lowercase.test(password))
    return "Password must contain at least one lowercase letter";
  if (!passwordRegex.number.test(password))
    return "Password must contain at least one number";
  if (!passwordRegex.special.test(password))
    return "Password must contain at least one special character";
  return null;
}
