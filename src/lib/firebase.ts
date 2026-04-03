// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app'''s Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDFcFJ3uZYbHk0rWpXbHPGqgwhWd9sMW0k",
  authDomain: "cuecloud-gfxmaster.firebaseapp.com",
  projectId: "cuecloud-gfxmaster",
  storageBucket: "cuecloud-gfxmaster.firebasestorage.app",
  messagingSenderId: "496335836996",
  appId: "1:496335836996:web:237e3eebbc078b2ee06911",
  measurementId: "G-CKWD75LQQF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
