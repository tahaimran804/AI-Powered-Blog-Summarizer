import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyA8Kwj9MBoWvgM8t7V6PKqEDxKaAc86PQc',
  authDomain: 'ai-powered-blog-summarizer.firebaseapp.com',
  projectId: 'ai-powered-blog-summarizer',
  storageBucket: 'ai-powered-blog-summarizer.firebasestorage.app',
  messagingSenderId: '209547366329',
  appId: '1:209547366329:web:064dcdc92a537cbbc7b068',
  measurementId: 'G-YL2GG0N13H',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth();
export { app, auth };
