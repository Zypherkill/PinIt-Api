import middy from '@middy/core';
import { getNotes } from '../../../services/notes.mjs';
import { authenticateUser } from '../../../middlewares/authenticateUser.mjs';
import { sendResponse } from '../../../responses/index.mjs';
import { errorHandler } from '../../../middlewares/errorHandler.mjs';

export const handler = middy(async (event) => {
	// Query-parametrar: ?userName=Hannes&order=desc
	const userName = event.queryStringParameters?.userName;
	const date = event.queryStringParameters?.date;

	try {
		const notes = await getNotes({ userName, date });
		return sendResponse(200, { notes });
	} catch (error) {
		console.error('ERROR fetching notes:', error.message);
		return sendResponse(500, { message: 'Internal server error' });
	}
})
	.use(errorHandler());
