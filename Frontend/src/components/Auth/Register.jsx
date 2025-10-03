import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore'; // <-- importera store
import './auth.css';

function Register({ isOpen, onClose }) {
	const [email, setEmail] = useState('');
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');

	const { registerUser, loading, error, isAuthenticated, user } =
		useAuthStore();

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (password !== confirmPassword) {
			alert('Lösenorden matchar inte');
			return;
		}

		try {
			await registerUser(username, email, password, confirmPassword); // <-- anropa store
			onClose(); // stänger modalen vid lyckad registrering
		} catch {
			console.error('Registration failed');
		}
	};

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<div className='postit postit-modal auth-modal'>
				<div className='pin' aria-hidden='true' />

				<button className='modal-close' onClick={onClose}>
					<ArrowLeft size={20} />
				</button>

				<h2>Registrera</h2>

				<form className='auth-form' onSubmit={handleSubmit}>
					<label>
						Email
						<input
							type='email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
					</label>

					<label>
						Användarnamn
						<input
							type='text'
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							required
						/>
					</label>

					<label>
						Lösenord
						<input
							type='password'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
						/>
					</label>

					<label>
						Bekräfta lösenord
						<input
							type='password'
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							required
						/>
					</label>

					<button type='submit' disabled={loading}>
						{loading ? 'Registrerar...' : 'Registrera'}
					</button>
				</form>

				{error && <p style={{ color: 'red' }}>{error}</p>}
				{isAuthenticated && (
					<p style={{ color: 'green' }}>
						Konto skapat! Välkommen {user?.userName} 🎉
					</p>
				)}
			</div>
		</Modal>
	);
}

export default Register;
