importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey:"AIzaSyCMC2EqJTnyBUzkmfolRciSKKVTjZxngHw",
  authDomain:"cnrtheroyal.firebaseapp.com",
  projectId:"cnrtheroyal",
  messagingSenderId:"170529459223",
  appId:"1:170529459223:web:8efcd83227e5abc82ea052"
});
firebase.messaging(); // bildirim içeriği Firebase tarafından otomatik gösterilir
