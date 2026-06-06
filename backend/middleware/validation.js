const AppError = require('../utils/AppError');

const validate = (schema) => {
  return (req, res, next) => {
    const errors = [];
    if (schema.body && req.body) {
      for (const [field, rules] of Object.entries(schema.body)) {
        const value = req.body[field];
        if (rules.required && (!value || (typeof value === 'string' && !value.trim()))) {
          errors.push(`${field} is required`);
          continue;
        }
        if (value && rules.minLength && value.toString().length < rules.minLength) {
          errors.push(`${field} must be at least ${rules.minLength} characters`);
        }
        if (value && rules.maxLength && value.toString().length > rules.maxLength) {
          errors.push(`${field} must be at most ${rules.maxLength} characters`);
        }
        if (value && rules.pattern && !rules.pattern.test(value)) {
          errors.push(rules.message || `${field} is invalid`);
        }
        if (value && rules.type === 'email' && !/^\S+@\S+\.\S+$/.test(value)) {
          errors.push('Please provide a valid email');
        }
      }
    }
    if (errors.length > 0) {
      return next(new AppError(errors.join('; '), 400));
    }
    next();
  };
};

module.exports = { validate };
