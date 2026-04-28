import admin from 'firebase-admin';
import { firebaseProjectId, firebaseClientEmail, firebasePrivateKey } from './env.js';

if (!admin.apps.length) {
    if (!firebaseClientEmail || !firebasePrivateKey) {
        throw new Error('Missing Firebase Admin credentials in handloom-backend/.env');
    }

    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: firebaseProjectId,
            clientEmail: firebaseClientEmail,
            privateKey: firebasePrivateKey,
        }),
    });
}

export const db = admin.firestore();
export const adminAuth = admin.auth();
