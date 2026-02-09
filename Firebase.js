// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyC9wxzNuHcilWPJfJsIuq-wVCLrfKgiMWs",
//   authDomain: "myproject-ce109.firebaseapp.com",
//   databaseURL: "https://myproject-ce109-default-rtdb.firebaseio.com",
//   projectId: "myproject-ce109",
//   storageBucket: "myproject-ce109.firebasestorage.app",
//   messagingSenderId: "71979508210",
//   appId: "1:71979508210:web:e8c1bd426b79e93633cb6b",
//   measurementId: "G-Z919BF30L4"
// };

// // Initialize Firebase
//  export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);


// import { initializeApp, getApps } from "firebase/app";
// import { getAuth } from "firebase/auth";

// const firebaseConfig = {
//  apiKey: "AIzaSyC9wxzNuHcilWPJfJsIuq-wVCLrfKgiMWs",
//   authDomain: "myproject-ce109.firebaseapp.com",
//   databaseURL: "https://myproject-ce109-default-rtdb.firebaseio.com",
//   projectId: "myproject-ce109",
//   storageBucket: "myproject-ce109.firebasestorage.app",
//   messagingSenderId: "71979508210",
//   appId: "1:71979508210:web:e8c1bd426b79e93633cb6b",
// };

// // prevent multiple initialization
// export const app = getApps().length === 0
//   ? initializeApp(firebaseConfig)
//   : getApps()[0];

// export const auth = getAuth(app);


 
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";   // ✅ MISSING IMPORT

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC9wxzNuHcilWPJfJsIuq-wVCLrfKgiMWs",
  authDomain: "myproject-ce109.firebaseapp.com",
  databaseURL: "https://myproject-ce109-default-rtdb.firebaseio.com",
  projectId: "myproject-ce109",
  storageBucket: "myproject-ce109.firebasestorage.app",
  messagingSenderId: "71979508210",
  appId: "1:71979508210:web:e8c1bd426b79e93633cb6b",
  measurementId: "G-Z919BF30L4"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ NOW THIS WORKS
export const auth = getAuth(app);
