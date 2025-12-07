
import { initializeApp ,getApp,getApps} from "firebase/app";
import {getAuth} from "@firebase/auth";
import {getFirestore} from "firebase/firestore";
import {env} from "google-logging-utils";

const firebaseConfig = {
    apiKey:  "AIzaSyDEzK1iW9oWbmjEYJW6TJpl2slxiE6wJGU" ,
    authDomain: "questifyai-b1f1c.firebaseapp.com",
    projectId:  "questifyai-b1f1c",
    storageBucket: "questifyai-b1f1c.firebasestorage.app",
    messagingSenderId:  "1020478516942",
    appId: "1:1020478516942:web:c9a1fc9a8742493bf56a9f",
    measurementId:"G-Y49PFQ2SJN",
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);