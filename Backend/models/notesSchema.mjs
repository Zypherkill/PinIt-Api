import Joi from 'joi';

export const notesSchema = Joi.object({
	text: Joi.string().min(1).max(100).required(),
	createdAt: Joi.string().isoDate().optional(),
});
