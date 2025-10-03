import {
	PutCommand,
	GetCommand,
	DeleteCommand,
	UpdateCommand,
	ScanCommand,
	QueryCommand,
} from '@aws-sdk/lib-dynamodb';
import { dynamoDb } from './client.mjs';

// Skapa en ny note
export const createNote = async ({
	noteId,
	userId,
	userName,
	text,
	createdAt,
}) => {
	const command = new PutCommand({
		TableName: 'Notes',
		Item: {
			noteId,
			userId,
			userName,
			text,
			createdAt: createdAt || new Date().toISOString(),
		},
	});
	await dynamoDb.send(command);
	return { noteId, userId, userName, text, createdAt };
};

export const getNotes = async ({ userName, date = 'asc' } = {}) => {
	const params = {
		TableName: 'Notes',
	};

	const result = await dynamoDb.send(new ScanCommand(params));
	let notes = result.Items || [];

	if (userName) {
		notes = notes.filter((note) => note.userName === userName);
	}

	notes.sort((a, b) => {
		const diff = new Date(a.createdAt) - new Date(b.createdAt);
		return date === 'desc' ? -diff : diff;
	});

	return notes;
};
// Uppdatera en note
export const changeNote = async ({ noteId, updates, userName }) => {
	// Hämta note för att kontrollera ägarskap
	const getCommand = new GetCommand({
		TableName: 'Notes',
		Key: { noteId },
	});

	const result = await dynamoDb.send(getCommand);
	const note = result.Item;

	if (!note) {
		throw new Error('Note not found');
	}

	if (note.userName !== userName) {
		throw new Error('Unauthorized: Cannot edit notes from other users');
	}

	// Uppdatera text
	const updateCommand = new UpdateCommand({
		TableName: 'Notes',
		Key: { noteId },
		UpdateExpression: 'SET #t = :text',
		ExpressionAttributeNames: { '#t': 'text' },
		ExpressionAttributeValues: { ':text': updates.text },
		ReturnValues: 'ALL_NEW',
	});

	const updatedResult = await dynamoDb.send(updateCommand);
	return updatedResult.Attributes;
};


// Radera en note
export const deleteNote = async ({ noteId, userName }) => {
	// Hämta notisen först
	const getCommand = new GetCommand({
		TableName: 'Notes',
		Key: { noteId },
	});

	const result = await dynamoDb.send(getCommand);
	const note = result.Item;

	if (!note) throw new Error('Note not found');
	if (note.userName !== userName) throw new Error('Unauthorized');

	const command = new DeleteCommand({
		TableName: 'Notes',
		Key: { noteId },
	});

	await dynamoDb.send(command);
	return true;
};
