import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDwmD_W0eRaBWAI0_abDawk5NRCFw16eSM",
  authDomain: "wastetrace-3d0d7.firebaseapp.com",
  databaseURL: "https://wastetrace-3d0d7-default-rtdb.firebaseio.com",
  projectId: "wastetrace-3d0d7",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, push, onValue };