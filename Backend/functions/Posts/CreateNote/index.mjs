import middy from '@middy/core';
import httpJsonBodyParser from '@middy/http-json-body-parser';
import { createNote } from '../../../services/notes.mjs';
import { authenticateUser } from '../../../middlewares/authenticateUser.mjs';
import { sendResponse } from '../../../responses/index.mjs';
import { validateNote } from '../../../middlewares/validateNote.mjs';
import {errorHandler} from '../../../middlewares/errorHandler.mjs';
import { v4 as uuidv4 } from 'uuid';

export const handler = middy(async (event) => {
	const { text } = event.body;
	const user = event.user;

	if (!text) {
		return sendResponse(400, { message: 'Text is required' });
	}

	const noteId = uuidv4();
	const createdAt = new Date().toISOString();

	const newNote = await createNote({
		noteId,
		userName: user.userName,
		text,
		createdAt,
	});

	return sendResponse(201, { message: 'Note created', note: newNote });
})
	.use(httpJsonBodyParser())
	.use(validateNote())
	.use(authenticateUser())
	.use (errorHandler());
