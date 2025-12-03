export const validateField = (value, field) => {
  const {IsMandatory, ValidationRules, FieldType} = field;
  
  if (IsMandatory && (!value || value.toString().trim() === '')) {
    return `${field.FieldLabel} is required`;
  }
  
  if (!value || !ValidationRules) return null;
  
  const {pattern, minValue, maxValue, maxLength, isEmail, maxSizeMB} = ValidationRules;
  
  if (pattern && !new RegExp(pattern).test(value)) {
    return `${field.FieldLabel} format is invalid`;
  }
  
  if (maxLength && value.length > maxLength) {
    return `${field.FieldLabel} must be ${maxLength} characters or less`;
  }
  
  if (FieldType === 'Number') {
    const numValue = Number(value);
    if (isNaN(numValue)) {
      return `${field.FieldLabel} must be a number`;
    }
    
    if (minValue && numValue < minValue) {
      return `${field.FieldLabel} must be at least ${minValue}`;
    }
    
    const currentYear = new Date().getFullYear();
    const maxVal = maxValue === 'currentYear' ? currentYear : maxValue;
    if (maxVal && numValue > maxVal) {
      return `${field.FieldLabel} must be ${maxVal} or less`;
    }
  }
  
  if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return `${field.FieldLabel} must be a valid email`;
  }
  
  return null;
};

export const validateForm = (formData, fields) => {
  const errors = {};
  
  fields.forEach(field => {
    const value = getNestedValue(formData, field.FieldName);
    const error = validateField(value, field);
    if (error) {
      errors[field.FieldName] = error;
    }
  });
  
  return errors;
};

export const getNestedValue = (obj, path) => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

export const setNestedValue = (obj, path, value) => {
  const keys = path.split('.');
  const lastKey = keys.pop();
  const target = keys.reduce((current, key) => {
    if (!current[key]) current[key] = {};
    return current[key];
  }, obj);
  target[lastKey] = value;
  return obj;
};