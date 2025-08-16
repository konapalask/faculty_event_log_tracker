// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDzG54EUocgOaK1tHhmU3lKn8FZQatBoNI",
  authDomain: "blackbucks-project1.firebaseapp.com",
  projectId: "blackbucks-project1",
  storageBucket: "blackbucks-project1.appspot.com",
  messagingSenderId: "450770738235",
  appId: "1:450770738235:web:xxxxxxxxxxxxxxxxxxxxxx"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, googleProvider, db, storage };
