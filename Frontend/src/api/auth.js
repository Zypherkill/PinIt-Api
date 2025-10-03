import axios from 'axios';

const API_URL =
	'https://iu05exrgt3.execute-api.eu-north-1.amazonaws.com/api/auth';

export const register = async (userName, email, password, confirmPassword) => {
	const res = await axios.post(`${API_URL}/register`, {
		userName,
		email,
		password,
		confirmPassword,
	});
	return res.data;
};

export const login = async (userName, password) => {
	const res = await axios.post(`${API_URL}/login`, {
		userName,
		password,
	});

	if (res.data.token) {
		localStorage.setItem('token', res.data.token);
	}

	return res.data;
};
