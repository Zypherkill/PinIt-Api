import React, { useState } from 'react';
import './Menu.css';
import { LogIn, StickyNote, X, LogOut, ArrowUpDown } from 'lucide-react';
import Login from '../Auth/Login';
import Register from '../Auth/Register';
import Modal from '../Modal/Modal';
import { useNotesStore } from '../../stores/notesStore';
import { useAuthStore } from '../../stores/authStore';

function Menu() {
	const [isLoginOpen, setIsLoginOpen] = useState(false);
	const [isRegisterOpen, setIsRegisterOpen] = useState(false);
	const [isNewPostOpen, setIsNewPostOpen] = useState(false);
	const [newText, setNewText] = useState('');

	const { addNote, fetchNotes, toggleSort, sortOrder } = useNotesStore();
	const { isAuthenticated, logoutUser } = useAuthStore();

	const handleCreateNote = async () => {
		if (!newText.trim()) return;
		await addNote(newText);
		setNewText('');
		setIsNewPostOpen(false);
	};

	const handleClickTitle = async () => {
		// Visa alla notes igen
		await fetchNotes();
	};

	return (
		<>
			<nav className='menu'>
				<section className='menu__left'>
					<img
						src='../../src/assets/logo.png'
						alt='PostIt logo'
						className='logo'
					/>
					<h1
						className='menu__left--title'
						style={{ cursor: 'pointer' }}
						onClick={handleClickTitle}>
						Pin It!
					</h1>
				</section>

				<section className='menu__right'>
					{isAuthenticated ? (
						<>
							<button
								className='menu-icon'
								title='Logga ut'
								onClick={logoutUser}>
								<LogOut size={30} />
							</button>
							<button
								className='menu-icon'
								title='Ny post'
								onClick={() => setIsNewPostOpen(true)}>
								<StickyNote size={30} />
							</button>
							<button
								className='menu-icon'
								title={`Sortera ${
									sortOrder === 'asc'
										? 'nyast → äldst'
										: 'äldst → nyast'
								}`}
								onClick={toggleSort}>
								<ArrowUpDown size={30} />
							</button>
						</>
					) : (
						<>
							<button
								className='menu-icon'
								title='Logga in'
								onClick={() => setIsLoginOpen(true)}>
								<LogIn size={30} />
							</button>
							<button
								className='menu-icon'
								title='Ny post'
								onClick={() =>
									alert('Logga in för att skapa en note')
								}>
								<StickyNote size={30} />
							</button>
						</>
					)}
				</section>
			</nav>

			<Login
				isOpen={isLoginOpen}
				onClose={() => setIsLoginOpen(false)}
				onShowRegister={() => {
					setIsLoginOpen(false);
					setIsRegisterOpen(true);
				}}
			/>

			<Register
				isOpen={isRegisterOpen}
				onClose={() => setIsRegisterOpen(false)}
			/>

			<Modal
				isOpen={isNewPostOpen}
				onClose={() => setIsNewPostOpen(false)}>
				<div className='postit postit-modal'>
					<button
						className='modal-close'
						onClick={() => setIsNewPostOpen(false)}
						title='Stäng'>
						<X size={20} />
					</button>
					<h2>Ny Note</h2>
					<textarea
						value={newText}
						onChange={(e) => setNewText(e.target.value)}
						placeholder='Skriv något här...'
						rows={5}
						className='note-textarea'
					/>
					<button onClick={handleCreateNote} className='create-btn'>
						Skapa
					</button>
				</div>
			</Modal>
		</>
	);
}

export default Menu;
