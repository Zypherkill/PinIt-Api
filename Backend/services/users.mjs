import { GetCommand, PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { dynamoDb } from './client.mjs';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt.mjs';

// Kolla om användarnamn eller email redan finns
export const checkUserExists = async ({ userName, email }) => {
	const command = new ScanCommand({
		TableName: 'Users',
		FilterExpression: 'userName = :userName OR email = :email',
		ExpressionAttributeValues: {
			':userName': userName,
			':email': email,
		},
	});

	try {
		const result = await dynamoDb.send(command);

		if (!result.Items || result.Items.length === 0) return null;

		const existing = result.Items[0];
		const conflicts = {};

		if (existing?.userName === userName) conflicts.userName = true;
		if (existing?.email === email) conflicts.email = true;

		return conflicts;
	} catch (error) {
		console.error('ERROR in db:', error.message);
		return null;
	}
};

// Skapa en ny användare
export const createUser = async ({ userName, email, hashedPassword }) => {
	const userId = uuidv4();

	const command = new PutCommand({
		TableName: 'Users',
		Item: {
			userId,
			userName,
			email,
			password: hashedPassword,
			createdAt: new Date().toISOString(),
		},
	});

	try {
		await dynamoDb.send(command);
		return { userId, userName, email };
	} catch (error) {
		console.error('ERROR saving user:', error.message);
		return null;
	}
};

// Logga in användare
export const loginUser = async ({ userName, password }) => {
	const command = new ScanCommand({
		TableName: 'Users',
		FilterExpression: 'userName = :userName',
		ExpressionAttributeValues: { ':userName': userName },
	});

	try {
		const result = await dynamoDb.send(command);
		const user = result.Items?.[0];

		if (!user) return { error: 'User not found' };

		const passwordMatch = await bcrypt.compare(password, user.password);
		if (!passwordMatch) return { error: 'Invalid password' };

		// Generera JWT
		const token = generateToken({
			userName: user.userName,
			userId: user.userId,
		});

		return {
			token,
			user: {
				userName: user.userName,
				email: user.email,
				userId: user.userId,
			},
		};
	} catch (error) {
		console.error('ERROR logging in user:', error.message);
		return { error: 'Internal server error' };
	}
};
