import Joi from "joi";

const bidSchema = Joi.object({
  amount: Joi.number()
    .strict()
    .required()
    .greater(0)
    .messages({
      "any.required": "Bid amount is required",
      "number.base": "Bid amount must be a valid number",
      "number.greater": "Bid amount must be greater than 0"
    })
});

export default bidSchema;