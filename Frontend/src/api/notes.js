import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const API_URL = 'https://iu05exrgt3.execute-api.eu-north-1.amazonaws.com/api/';

// Helper för headers
const authHeader = () => {
	const token = useAuthStore.getState().token;
	return token ? { Authorization: `Bearer ${token}` } : {};
};

// Hämta notes (med filter/sortering via query)
export const getNotes = async ({ userName, date } = {}) => {
	const res = await axios.get(`${API_URL}/notes`, {
		headers: authHeader(),
		params: { userName, date }, // skicka både userName och date
	});
	return res.data;
};

// Skapa note
export const createNote = async ({ text }) => {
	const res = await axios.post(
		`${API_URL}/notes`,
		{ text },
		{ headers: authHeader() }
	);
	return res.data.note;
};

// Uppdatera note
export const changeNote = async (noteId, { text }) => {
	const res = await axios.put(
		`${API_URL}/notes/${noteId}`,
		{ text },
		{ headers: authHeader() }
	);
	return res.data.updatedNote;
};

// Radera note
export const deleteNote = async (noteId) => {
	await axios.delete(`${API_URL}/notes/${noteId}`, { headers: authHeader() });
};
