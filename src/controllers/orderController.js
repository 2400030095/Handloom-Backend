import { db } from '../config/firebaseAdmin.js';
import { serializeDoc } from '../utils/serializeDoc.js';

export async function getOrders(req, res) {
    try {
        const snapshot = await db.collection('orders')
            .where('userId', '==', req.user.uid)
            .get();

        return res.json(snapshot.docs.map(serializeDoc));
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

export async function createOrder(req, res) {
    try {
        const orderData = {
            ...req.body,
            userId: req.user.uid,
            createdAt: req.body.createdAt || new Date().toISOString(),
        };

        const ref = await db.collection('orders').add(orderData);
        const saved = await ref.get();
        return res.status(201).json(serializeDoc(saved));
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
