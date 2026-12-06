import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDs6qDVrbFw9Y9FYiRdLtIFGcUogTPD6iA",
    authDomain: "gestaopro-21960.firebaseapp.com",
    projectId: "gestaopro-21960",
    storageBucket: "gestaopro-21960.firebasestorage.app",
    messagingSenderId: "388508372747",
    appId: "1:388508372747:web:e4f576248e7a89160cdc0e"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };