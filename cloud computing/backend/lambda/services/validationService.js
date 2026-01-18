/**
 * Input validation service
 * Ensures incoming request payloads are valid
 */

function isEmpty(value) {
  return value === undefined || value === null || value === "";
}

function validateItemPayload(payload) {
  const errors = [];

  if (isEmpty(payload.name)) {
    errors.push("Item name is required");
  }

  if (isEmpty(payload.price)) {
    errors.push("Item price is required");
  } else if (isNaN(payload.price)) {
    errors.push("Item price must be a number");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

function validateUserRegistration(payload) {
  const errors = [];

  if (isEmpty(payload.email)) {
    errors.push("Email is required");
  }

  if (isEmpty(payload.password)) {
    errors.push("Password is required");
  } else if (payload.password.length < 6) {
    errors.push("Password must be at least 6 characters long");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

module.exports = {
  validateItemPayload,
  validateUserRegistration
};
