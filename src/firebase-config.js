// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAeHb67PCtauM98zpcpUO30OkUhPNHIbTY",
  authDomain: "shop-express-7ec2a.firebaseapp.com",
  databaseURL: "https://shop-express-7ec2a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "shop-express-7ec2a",
  storageBucket: "shop-express-7ec2a.firebasestorage.app",
  messagingSenderId: "328703849054",
  appId: "1:328703849054:web:044595e13389880e3b7acf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);