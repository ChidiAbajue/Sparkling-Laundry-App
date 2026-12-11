import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAHox9AUJScd4AqVOPdSkSP13aDTCU0sB4',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'sparkling-laundry-emoji-digit.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'sparkling-laundry-emoji-digit',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'sparkling-laundry-emoji-digit.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '799429007',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:799429007:web:a825d9884404e5de463bfa',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-J031F89LT0',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)
