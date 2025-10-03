import { sendResponse } from '../responses/index.mjs';

export const errorHandler = () => ({
	onError: (handler) => {
		console.error('Error caught by middleware:', handler.error);

		const statusCode =
			handler.error.statusCode && Number(handler.error.statusCode) >= 400
				? handler.error.statusCode
				: 500;

		handler.response = sendResponse(statusCode, {
			success: false,
			message: handler.error.message || 'Internal Server Error',
		});
	},
});
