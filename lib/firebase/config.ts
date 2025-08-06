import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// 🔥 HARDCODED CONFIG (copied from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyAIdJ_D-WfuJgb9dIEwaOKFlY4fCd_dYe0",
  authDomain: "expense-manager-app-48b3e.firebaseapp.com",
  projectId: "expense-manager-app-48b3e",
  storageBucket: "expense-manager-app-48b3e.appspot.com",
  messagingSenderId: "926757891763",
  appId: "1:926757891763:web:618a3667d9a4a30b740ac6",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { auth, firestore, app, storage };
