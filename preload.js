const { contextBridge, ipcRenderer } = require('electron');
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, setDoc, doc } = require('firebase/firestore');

// Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Expose safe API sa renderer
contextBridge.exposeInMainWorld('firebaseAPI', {
  addUser: async (userId, data) => {
    await setDoc(doc(db, "users", userId), data);
  },
  getUsers: async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    let users = [];
    querySnapshot.forEach((doc) => users.push({ id: doc.id, ...doc.data() }));
    return users;
  }
});
