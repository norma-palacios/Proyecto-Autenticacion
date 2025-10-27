// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCHzYYM13YS9iUXX_BQB0jLMUN7ZhI-dns",
  authDomain: "auth-app-7eddb.firebaseapp.com",
  projectId: "auth-app-7eddb",
  storageBucket: "auth-app-7eddb.appspot.com",
  messagingSenderId: "85563240051",
  appId: "1:85563240051:web:095f2633cfc80be79d0406"
};

// ID  desde Google Cloud
export const googleOAuthConfig = {
  expoClientId: '1078020319353-852faaiklk3mhhd5n9guopv7er6cge9c.apps.googleusercontent.com',
  iosClientId: '1078020319353-t0blnuhmj7s2hv3k7b7djpe8mhb69on5.apps.googleusercontent.com',
  webClientId: '1078020319353-852faaiklk3mhhd5n9guopv7er6cge9c.apps.googleusercontent.com',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const authFirebase = getAuth(app);

