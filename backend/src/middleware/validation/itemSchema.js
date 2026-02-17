import Joi from "joi";
import { categoryMap } from "./categoryMap.js";

const categories = Object.keys(categoryMap);
const allSubcategories = [...new Set(Object.values(categoryMap).flat())];

export const itemSchema = Joi.object({
  name: Joi.string().min(1).required(),

  category: Joi.string().valid(...categories).required(),
  subcategory: Joi.string().valid(...allSubcategories).required(),

  firstBid: Joi.number().positive().required(),
  buyPrice: Joi.number().positive().optional(),

  location: Joi.string().optional(),
  country: Joi.string().optional(),
  start: Joi.date().min("now").required().messages({"date.min": `"started" cannot be earlier than now`}),
  end: Joi.date().greater(Joi.ref("start")).required(), // ensure ends > started
  description: Joi.string().optional()
}).custom((value, helpers) => {
  const allowedSubs = categoryMap[value.category];
  if (!allowedSubs.includes(value.subcategory)) {
    return helpers.error("any.invalid", {
      message: `Subcategory ${value.subcategory} does not belong to category ${value.category}`
    });
  }

  // Ensure buyPrice >= firstBid if provided
  if (value.buyPrice != null && value.buyPrice < value.firstBid) {
    return helpers.error("any.invalid", {
      message: "Buy price must be greater than or equal to first bid"
    });
  }

  return value;
}, "Category/Subcategory conformity + price logic");

// Allowed updates while live
export const liveItemUpdateSchema = Joi.object({
  buyPrice: Joi.number().optional().positive(),
  currently: Joi.number().optional().positive(),
  location: Joi.string().optional().max(255),
  country: Joi.string().optional().max(255),
  description: Joi.string().optional().max(2000),
  start: Joi.date().min("now").optional().messages({"date.min": `"started" cannot be earlier than now`})
}).custom((value, helpers) => {
  console.log(" Joi validation received:", value);
  // Business rule: buyPrice must be >= currently if provided
  if (value.buyPrice != null && value.currently != null && value.buyPrice < value.currently) {
    return helpers.error("any.invalid", {
      message: "Buy price cannot be lower than current highest bid"
    });
  }
  return value;
}, "Live item update rules");
