const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    const errorMessages = error.errors.map((e) => `${e.path.join('.')}: ${e.message}`);
    next(new ApiError(400, errorMessages.join(', ')));
  }
};

module.exports = validate;