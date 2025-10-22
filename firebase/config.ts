// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAjsei_9l6ayJll1EhsRCLUq7WHpWitJwI",
  authDomain: "autentificacion-proyecto-9b9ce.firebaseapp.com",
  projectId: "autentificacion-proyecto-9b9ce",
  storageBucket: "autentificacion-proyecto-9b9ce.firebasestorage.app",
  messagingSenderId: "399048156319",
  appId: "1:399048156319:web:0c935d7117ee96af816eaa",
  measurementId: "G-V2G3G84RC2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const authFirebase = getAuth(app);

