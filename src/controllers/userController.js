import { db } from '../config/firebaseAdmin.js';
import { serializeDoc } from '../utils/serializeDoc.js';

export async function getUserProfile(req, res) {
    try {
        const doc = await db.collection('users').doc(req.params.id).get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json(serializeDoc(doc));
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

export async function createOrUpdateUserProfile(req, res) {
    try {
        if (req.user.uid !== req.params.id) {
            return res.status(403).json({ error: 'Cannot create another user profile' });
        }

        const userData = {
            ...req.body,
            updatedAt: new Date().toISOString(),
        };

        await db.collection('users').doc(req.params.id).set(userData, { merge: true });
        const saved = await db.collection('users').doc(req.params.id).get();
        return res.status(201).json(serializeDoc(saved));
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
