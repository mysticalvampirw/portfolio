const firebaseConfig = {
  apiKey: "AIzaSyBYplVtDYWNqhnIi5JC06jSqsI2sHcSj5Y",
  authDomain: "portfolio-ae482.firebaseapp.com",
  projectId: "portfolio-ae482",
  storageBucket: "portfolio-ae482.appspot.com",
  messagingSenderId: "777314601481",
  appId: "1:777314601481:web:7b6690fddf98cb188ec6d8"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();
const ADMIN_EMAIL = "nunessilveiravitoria@gmail.com";