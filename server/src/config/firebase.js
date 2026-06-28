import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { createRequire } from 'module';

// Enables importing a local JSON file smoothly when using ES Modules
const require = createRequire(import.meta.url);
const serviceAccount = require('../../serviceAccountKey.json');

// Initialize Firebase Admin SDK
initializeApp({
  credential: cert(serviceAccount)
});

// Export database and auth instances for routes to use
export const db = getFirestore();
export const auth = getAuth();

console.log('🔥 Firebase Admin SDK successfully connected to Firestore!');