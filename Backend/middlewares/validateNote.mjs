import { notesSchema } from '../models/notesSchema.mjs';

export const validateNote = () => ({
	before: (handler) => {
		if (!handler.event.body) throw new Error('No body provided');
		const { error } = notesSchema.validate(handler.event.body);
		if (error) throw new Error(error.details[0].message);
	},
});
