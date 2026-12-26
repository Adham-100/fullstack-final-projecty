// A function that takes a Joi schema and returns a middleware.
// So I write the validation code one time and use it in all the routes.
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body);

    if (error) {
      return res.status(400).jsend.fail({ message: error.details[0].message });
    }

    req.body = value;
    next();
  };
};

module.exports = validate;
