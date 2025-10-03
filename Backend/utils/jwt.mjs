import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || 'hannesärcool';

export const generateToken = (user) => {
    const payload = { userId: user.userId, userName: user.userName };
    return jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
};

export const verifyToken = (token) => {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        console.log('JWT verification failed:', error.message);
        return null;
    }
};

