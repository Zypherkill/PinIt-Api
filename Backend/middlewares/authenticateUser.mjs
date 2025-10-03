import { verifyToken } from '../utils/jwt.mjs';

export const authenticateUser = () => ({
	before: (handler) => {
		const authHeader =
			handler.event.headers?.Authorization ||
			handler.event.headers?.authorization;

		if (!authHeader) {
			throw new Error('No token provided');
		}

		// Förväntar "Bearer <token>"
		const token = authHeader.split(' ')[1];
		if (!token) {
			throw new Error('Malformed token');
		}

		const user = verifyToken(token);
		if (!user) {
			throw new Error('Unauthorized');
		}

		// Lägg användaren på eventet så endpoints kan läsa
		handler.event.user = user;
	},
});
