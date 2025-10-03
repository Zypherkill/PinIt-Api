import middy from '@middy/core';
import httpJsonBodyParser from '@middy/http-json-body-parser';
import { changeNote } from '../../../services/notes.mjs';
import { authenticateUser } from '../../../middlewares/authenticateUser.mjs';
import { sendResponse } from '../../../responses/index.mjs';
import { errorHandler } from '../../../middlewares/errorHandler.mjs';

export const handler = middy(async (event) => {
	const noteId = event.pathParameters?.id;
	const { text } = event.body;
	const user = event.user;

	if (!noteId || !text) {
		return sendResponse(400, {
			message: 'noteId (query) and text (body) are required',
		});
	}

	try {
		const updatedNote = await changeNote({
			noteId,
			updates: { text },
			userName: user.userName,
		});
		return sendResponse(200, { message: 'Note updated', updatedNote });
	} catch (error) {
		return sendResponse(403, { message: error.message }); // Unauthorized eller andra fel
	}
})
	.use(httpJsonBodyParser())
	.use(authenticateUser())
	.use(errorHandler());
