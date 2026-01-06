// Firebase core
import { initializeApp } from "firebase/app";

// Firebase auth
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFdqbXV8xMszc1eQw4cDz9QeNXDzZg-AM",
  authDomain: "sentimental-analysis-c7819.firebaseapp.com",
  projectId: "sentimental-analysis-c7819",
  appId: "1:1098744867224:web:e60048a2a3ef94f76de3ed",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth exports
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
