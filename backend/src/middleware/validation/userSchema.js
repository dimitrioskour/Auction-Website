import Joi from "joi";

export const userRegisterSchema = Joi.object({
  username: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  firstname: Joi.string().required(),
  lastname: Joi.string().required(),
  phonenumber: Joi.string()
  .pattern(/^\d{10}$/)
  .required()
  .messages({
    "phonenumber.pattern.base": "Phonenumber must be exactly 10 digits"
  }),
  geolocation: Joi.string().optional(),
  address: Joi.string().optional(),
  afm: Joi.string()
  .pattern(/^\d{9}$/)
  .required()
  .messages({
    "afm.pattern.base": "AFM must be exactly 9 digits"
  })
})

export const userLoginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
})

export const updateUserSchema = Joi.object({
  username: Joi.string().min(3),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  firstname: Joi.string(),
  lastname: Joi.string(),
  phonenumber: Joi.string()
  .pattern(/^\d{10}$/)
  .messages({
    "phonenumber.pattern.base": "Phonenumber must be exactly 10 digits"
  }),
  geolocation: Joi.string(),
  address: Joi.string(),
  afm: Joi.string()
  .pattern(/^\d{9}$/)
  .messages({
    "afm.pattern.base": "AFM must be exactly 9 digits"
  })
}).min(1);