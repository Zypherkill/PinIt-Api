import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore'; // <-- importera store
import './auth.css';

function Login({ isOpen, onClose, onShowRegister }) {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');

	const { loginUser, loading, error, isAuthenticated, user } = useAuthStore();

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await loginUser(username, password); // <-- anropa login från store
			onClose(); // stänger hela login-modalen om lyckad login
		} catch {
			console.error('Login failed');
		}
	};

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<div className='auth-modal'>
				<div className='pin' aria-hidden='true' />
				<button className='modal-close' onClick={onClose}>
					<ArrowLeft size={20} />
				</button>

				<h2>Logga in</h2>
				<form className='auth-form' onSubmit={handleSubmit}>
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
					<button type='submit' disabled={loading}>
						{loading ? 'Loggar in...' : 'Logga in'}
					</button>
				</form>

				{error && <p style={{ color: 'red' }}>{error}</p>}
				{isAuthenticated && (
					<p style={{ color: 'green' }}>
						Inloggad som {user?.userName || 'okänd'} 🎉
					</p>
				)}

				<p>
					Har du inget konto?{' '}
					<span
						onClick={onShowRegister}
						style={{ cursor: 'pointer', color: 'blue' }}>
						Registrera
					</span>
				</p>
			</div>
		</Modal>
	);
}

export default Login;
