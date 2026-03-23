import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyAH-RscV3aCUqeQYiGorWaGkHhtR9nM6w4",
  authDomain: "jobmatch-portal.firebaseapp.com",
  projectId: "jobmatch-portal",
  storageBucket: "jobmatch-portal.firebasestorage.app",
  messagingSenderId: "994604247731",
  appId: "1:994604247731:web:307e26d081b44995755ec6",
  measurementId: "G-50VBCBZD05"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;
