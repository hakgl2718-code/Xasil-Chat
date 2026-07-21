import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCrsJJTGLE9p3rFFuNQNRzjG8wiOdTpLpA",
  authDomain: "reflected-catwalk-7n56p.firebaseapp.com",
  projectId: "reflected-catwalk-7n56p",
  storageBucket: "reflected-catwalk-7n56p.firebasestorage.app",
  messagingSenderId: "81906784984",
  appId: "1:81906784984:web:a1a19dda6fad169631d5ad"
};

const databaseId = "ai-studio-xasilchat-975b88d6-ce53-4bcb-8734-033ac37cee93";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, databaseId);
export const googleProvider = new GoogleAuthProvider();
