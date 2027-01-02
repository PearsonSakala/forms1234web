import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
const firebaseConfig = {
  apiKey: "AIzaSyAdlCngpsep0zVlQlpgBd1Ym1gPAV2iPhU",
  authDomain: "form1234-aa5b2.firebaseapp.com",
  projectId: "form1234-aa5b2",
  storageBucket: "form1234-aa5b2.firebasestorage.app",
  messagingSenderId: "471261734069",
  appId: "1:471261734069:web:1e12e73bbb993d52dd0afc"
};
const app = initializeApp(firebaseConfig);
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
const db = getFirestore(app);
const file = new URLSearchParams(location.search).get("file");
if (file) {
    addDoc(collection(db, "events"), { book: file, action: "view", time: serverTimestamp() });
}