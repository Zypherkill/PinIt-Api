import React, { useState } from 'react';
import { Edit3, Trash2, Check, X } from 'lucide-react';
import './PostIt.css';
import Modal from '../Modal/Modal';
import { useNotesStore } from '../../stores/notesStore';
import { useAuthStore } from '../../stores/authStore';

function PostIt({ note, variant = 'board', rotation, onClose }) {
	const [open, setOpen] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [newText, setNewText] = useState(note.text);

	const { removeNote, updateNote, fetchNotesByUser } = useNotesStore();
	const { user } = useAuthStore();

	const isModal = variant === 'modal';
	const style = {
		'--rotation': rotation || `${Math.floor(Math.random() * 10 - 5)}deg`,
	};

	const isOwner = user && note.userName === user.userName;

	const handleDelete = async () => {
		if (window.confirm('Är du säker på att du vill ta bort noten?')) {
			await removeNote(note.noteId);
			if (onClose) onClose();
		}
	};

	const handleSave = async () => {
		if (newText.trim() && newText !== note.text) {
			await updateNote(note.noteId, newText);
		}
		setIsEditing(false);
	};

	const handleClickUser = () => {
		if (note.userName) {
			fetchNotesByUser(note.userName);
		}
	};

	const formattedDate = note.createdAt
		? new Date(note.createdAt).toISOString().split('T')[0]
		: '';

	return (
		<>
			<div
				className={`postit${isModal ? ' postit-modal' : ''}`}
				style={style}
				onClick={!isModal ? () => setOpen(true) : undefined}>
				{!isModal && <div className='pin' aria-hidden='true' />}

				{isModal && (
					<div className='modal-actions'>
						{isOwner &&
							(isEditing ? (
								<>
									<button
										className='icon-btn'
										title='Spara'
										onClick={handleSave}>
										<Check size={20} />
									</button>
									<button
										className='icon-btn'
										title='Avbryt'
										onClick={() => {
											setIsEditing(false);
											setNewText(note.text);
										}}>
										<X size={20} />
									</button>
								</>
							) : (
								<>
									<button
										className='icon-btn'
										title='Redigera'
										onClick={() => setIsEditing(true)}>
										<Edit3 size={20} />
									</button>
									<button
										className='icon-btn'
										title='Ta bort'
										onClick={handleDelete}>
										<Trash2 size={20} />
									</button>
								</>
							))}

						{/* Stäng-knappen visas alltid */}
						<button
							className='icon-btn close'
							onClick={onClose}
							title='Stäng'>
							✕
						</button>
					</div>
				)}

				<div className='content'>
					{isEditing ? (
						<textarea
							className='note-textarea'
							value={newText}
							onChange={(e) => setNewText(e.target.value)}
							autoFocus
						/>
					) : (
						<p>{note.text}</p>
					)}
				</div>

				<div className='footer'>
					<span
						className='username'
						style={{
							cursor: 'pointer',
						}}
						onClick={(e) => {
							e.stopPropagation(); // hindrar att onClick på postit div triggas
							handleClickUser();
						}}>
						{note.userName}
					</span>

					<span className='date'>{formattedDate}</span>
				</div>
			</div>

			{!isModal && (
				<Modal isOpen={open} onClose={() => setOpen(false)}>
					<PostIt
						note={note}
						variant='modal'
						rotation={style['--rotation']}
						onClose={() => setOpen(false)}
					/>
				</Modal>
			)}
		</>
	);
}

export default PostIt;
