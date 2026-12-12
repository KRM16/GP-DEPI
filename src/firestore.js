// Firestore is loaded lazily (dynamic import) so it stays out of the main bundle.
import { getFirestore } from 'firebase/firestore';
import { app } from './firebase';

export const db = getFirestore(app);
