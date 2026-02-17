//generic validation middleware used in all schemas, in the end it attaches the data that are validated into the req body
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      error: "ValidationError",
      details: error.details.map(d => d.message)
    });
  }

  req.validated = value;

  next();
};

export default validate;
