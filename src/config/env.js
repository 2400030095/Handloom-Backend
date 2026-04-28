export const port = process.env.PORT || 4000;
export const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
export const firebaseProjectId = process.env.FIREBASE_PROJECT_ID || 'handloom-fashion';
export const firebaseClientEmail = process.env.FIREBASE_CLIENT_EMAIL;
export const firebasePrivateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');
