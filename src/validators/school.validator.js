const Joi = require("joi");

const createSchoolSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(150)
    .required()
    .messages({
      "string.empty": "School name is required",
      "string.min": "School name must be at least 2 characters",
      "string.max": "School name cannot exceed 150 characters",
    }),
});

module.exports = {
  createSchoolSchema,
};
