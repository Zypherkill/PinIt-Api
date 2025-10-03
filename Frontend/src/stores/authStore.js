import { create } from 'zustand';
import { login, register } from '../api/auth';

export const useAuthStore = create((set) => ({
	user: null,
	token: localStorage.getItem('token') || null,
	isAuthenticated: !!localStorage.getItem('token'),
	loading: false,
	error: null,

	// 🔹 Register user
	registerUser: async (userName, email, password, confirmPassword) => {
		set({ loading: true, error: null });
		try {
			const data = await register(
				userName,
				email,
				password,
				confirmPassword
			);
			set({ loading: false });
			return data;
		} catch (error) {
			set({
				error: error.response?.data?.message || 'Registration failed',
				loading: false,
			});
			throw error;
		}
	},

	// 🔹 Login user
	loginUser: async (userName, password) => {
		set({ loading: true, error: null });
		try {
			const data = await login(userName, password);

			localStorage.setItem('token', data.token);

			set({
				user: data.user,
				token: data.token,
				isAuthenticated: true,
				loading: false,
			});

			return data;
		} catch (error) {
			set({
				error: error.response?.data?.message || 'Login failed',
				loading: false,
			});
			throw error;
		}
	},

	// 🔹 Logout user
	logoutUser: () => {
		localStorage.removeItem('token');
		set({
			user: null,
			token: null,
			isAuthenticated: false,
		});
	},
}));
