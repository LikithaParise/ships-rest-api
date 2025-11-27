// Validation functions for ship data

const validateEmail = (email) => {
  if (!email) return true; // Email is optional
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateShipData = (shipData, isUpdate = false) => {
  const errors = [];

  // Name validation (required for creation, optional for update)
  if (!isUpdate && !shipData.name) {
    errors.push('Name is required');
  }
  if (shipData.name !== undefined && typeof shipData.name !== 'string') {
    errors.push('Name must be a string');
  }
  if (shipData.name !== undefined && shipData.name.trim().length === 0) {
    errors.push('Name cannot be empty');
  }
  if (shipData.name !== undefined && shipData.name.length > 100) {
    errors.push('Name must be less than 100 characters');
  }

  // Type validation (optional)
  if (shipData.type !== undefined && typeof shipData.type !== 'string') {
    errors.push('Type must be a string');
  }

  // Registration number validation (optional)
  if (shipData.registrationNumber !== undefined && typeof shipData.registrationNumber !== 'string') {
    errors.push('Registration number must be a string');
  }

  // Capacity validation (optional)
  if (shipData.capacity !== undefined) {
    const capacity = Number(shipData.capacity);
    if (isNaN(capacity) || capacity < 0) {
      errors.push('Capacity must be a non-negative number');
    }
  }

  // Email validation (optional but must be valid if provided)
  if (shipData.email !== undefined && shipData.email !== '' && !validateEmail(shipData.email)) {
    errors.push('Email must be a valid email address');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  validateShipData,
  validateEmail
};
