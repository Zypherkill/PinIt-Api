import middy from '@middy/core';
import httpJsonBodyParser from '@middy/http-json-body-parser';
import { sendResponse } from '../../../responses/index.mjs';
import { errorHandler } from '../../../middlewares/errorHandler.mjs';
import { validateLogin } from '../../../middlewares/validateLogin.mjs';
import { loginUser } from '../../../services/users.mjs';

export const handler = middy(async (event) => {
	const { userName, password } = event.body;

	// Anropa loginUser från services
	const result = await loginUser({ userName, password });

	if (result.error) {
		return sendResponse(401, { message: result.error });
	}

	// Returnera token och användardata
	return sendResponse(200, {
		message: 'Login successful',
		token: result.token,
		user: result.user,
	});
})
	.use(httpJsonBodyParser())
	.use(validateLogin())
	.use(errorHandler());
