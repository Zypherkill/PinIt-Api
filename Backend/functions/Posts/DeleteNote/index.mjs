import middy from '@middy/core';
import { sendResponse } from '../../../responses/index.mjs';
import { errorHandler } from '../../../middlewares/errorHandler.mjs';
import { authenticateUser } from '../../../middlewares/authenticateUser.mjs';
import { deleteNote } from '../../../services/notes.mjs';

export const handler = middy(async (event) => {
	const noteId = event.pathParameters?.id;
	const user = event.user;

	if (!noteId) {
		return sendResponse(400, { message: 'noteId (path) is required' });
	}

	try {
		await deleteNote({ noteId, userName: user.userName });
		return sendResponse(200, { message: 'Note deleted successfully' });
	} catch (error) {
		return sendResponse(403, { message: error.message });
	}
})
	.use(authenticateUser())
	.use(errorHandler());
