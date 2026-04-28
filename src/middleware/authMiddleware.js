import { adminAuth } from '../config/firebaseAdmin.js';

export async function requireAuth(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';

    if (!token) {
        return res.status(401).json({ error: 'Missing authorization token' });
    }

    try {
        req.user = await adminAuth.verifyIdToken(token);
        return next();
    } catch {
        return res.status(401).json({ error: 'Invalid authorization token' });
    }
}
