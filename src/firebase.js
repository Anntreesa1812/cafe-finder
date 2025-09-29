// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCJwxNergGpfSoON6UDXZfnyzl_TecL2xs",
  authDomain: "cafe-finder-e296a.firebaseapp.com",
  projectId: "cafe-finder-e296a",
  storageBucket: "cafe-finder-e296a.firebasestorage.app",
  messagingSenderId: "947667781609",
  appId: "1:947667781609:web:89d77f7cf2b3f4199f6d78",
  measurementId: "G-HX6NT9VMFY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);