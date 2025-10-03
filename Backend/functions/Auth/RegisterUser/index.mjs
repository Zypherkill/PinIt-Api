import middy from '@middy/core';
import httpJsonBodyParser from '@middy/http-json-body-parser';
import bcrypt from 'bcryptjs';
import { sendResponse } from '../../../responses/index.mjs';
import { errorHandler } from '../../../middlewares/errorHandler.mjs';
import { validateUser } from '../../../middlewares/validateUser.mjs';
import { createUser, checkUserExists } from '../../../services/users.mjs';

export const handler = middy(async (event) => {
	const { userName, email, password } = event.body;

	// Kontrollera om användarnamn eller email redan finns
	const conflicts = await checkUserExists({ userName, email });

	if (conflicts) {
		let message = 'Conflict: ';
		if (conflicts.userName) message += 'Username already exists. ';
		if (conflicts.email) message += 'Email already exists.';
		return sendResponse(400, { message: message.trim() });
	}

	// Hasha lösenord
	const hashedPassword = await bcrypt.hash(password, 10);

	// Skapa användare
	const user = await createUser({ userName, email, hashedPassword });

	return sendResponse(201, {
		message: 'User registered successfully',
		user,
	});
})
	.use(httpJsonBodyParser())
	.use(validateUser())
	.use(errorHandler());
