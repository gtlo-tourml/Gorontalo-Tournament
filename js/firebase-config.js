const firebaseConfig = {
  apiKey: "AIzaSyAvkdzJ_OgL0Rdp5sJoGYFrCroB3WYxeOE",
  authDomain: "bracket-open-tournament-ml.firebaseapp.com",
  databaseURL: "https://bracket-open-tournament-ml-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "bracket-open-tournament-ml",
  storageBucket: "bracket-open-tournament-ml.firebasestorage.app",
  messagingSenderId: "139615574490",
  appId: "1:139615574490:web:cba78955e82d246ebcc8e3",
  measurementId: "G-0BDCFE0XSK"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.database();

// Definisi Admin secara Global
const urlParams = new URLSearchParams(window.location.search);
const isAdmin = urlParams.get('role') === 'panitiaM7';