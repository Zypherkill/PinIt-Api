import React, { useEffect } from 'react';
import PostIt from '../PostIt/PostIt';
import './board.css';
import Menu from '../Menu/Menu';
import { useNotesStore } from '../../stores/notesStore';

function Board() {
	const { notes, fetchNotes, loading, error } = useNotesStore();

	useEffect(() => {
		fetchNotes(); // Hämta notes när board mountas
	}, [fetchNotes]);

	return (
		<div className='wrapper'>
			<Menu />
			<div className='board'>
				{loading && <p>Laddar...</p>}
				{error && <p style={{ color: 'red' }}>{error}</p>}
				{notes.length === 0 && !loading && <p>Inga notes än.</p>}

				{notes.map((note) => (
					<PostIt key={note.noteId} note={note} />
				))}
			</div>
		</div>
	);
}

export default Board;
