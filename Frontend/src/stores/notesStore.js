import { create } from 'zustand';
import { getNotes, createNote, changeNote, deleteNote } from '../api/notes';

export const useNotesStore = create((set, get) => ({
	notes: [],
	loading: false,
	error: null,
	filteredUser: null, // ny state för användarfilter
	sortOrder: 'desc', // ny state för sortering

	// Hämta notes med möjlighet att filtrera på userName och sortera
	fetchNotes: async ({ userName = null, date = null } = {}) => {
		set({ loading: true, error: null });
		try {
			const data = await getNotes({
				userName,
				date: date || get().sortOrder,
			});
			set({
				notes: Array.isArray(data) ? data : data.notes || [],
				loading: false,
				filteredUser: userName,
				sortOrder: date || get().sortOrder,
			});
		} catch (err) {
			set({ error: err.message, loading: false });
		}
	},

	fetchNotesByUser: async (userName) => {
		set({ loading: true, error: null });
		try {
			const data = await getNotes({ userName, date: get().sortOrder });
			set({
				notes: Array.isArray(data) ? data : data.notes || [],
				loading: false,
				filteredUser: userName,
			});
		} catch (err) {
			set({ error: err.message, loading: false });
		}
	},

	// Toggle sortering (nyast ↔ äldst) för nuvarande filter
	toggleSort: async () => {
		const newOrder = get().sortOrder === 'asc' ? 'desc' : 'asc';
		set({ sortOrder: newOrder });
		await get().fetchNotes({
			userName: get().filteredUser,
			date: newOrder,
		});
	},

	// Skapa ny note
	addNote: async (text) => {
		set({ loading: true, error: null });
		try {
			const newNote = await createNote({ text });
			set({ notes: [newNote, ...get().notes], loading: false });
		} catch (err) {
			set({ error: err.message, loading: false });
		}
	},

	// Ändra note
	updateNote: async (noteId, text) => {
		set({ loading: true, error: null });
		try {
			const updatedNote = await changeNote(noteId, { text });
			set({
				notes: get().notes.map((n) =>
					n.noteId === noteId ? { ...n, text: updatedNote.text } : n
				),
				loading: false,
			});
		} catch (err) {
			set({ error: err.message, loading: false });
		}
	},

	// Radera note
	removeNote: async (noteId) => {
		set({ loading: true, error: null });
		try {
			await deleteNote(noteId);
			set({
				notes: get().notes.filter((n) => n.noteId !== noteId),
				loading: false,
			});
		} catch (err) {
			set({ error: err.message, loading: false });
		}
	},
}));
