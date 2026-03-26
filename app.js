import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_AUTH_DOMAIN",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_STORAGE_BUCKET",
  messagingSenderId: "PASTE_MSG_ID",
  appId: "PASTE_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const users = {
Admin: "1234",
Tapesh: "1111",
Raj: "2222",
Amit: "3333",
Pooja: "4444",
Kiran: "5555"
};

window.login = function() {
let u = document.getElementById("user").value;
let p = document.getElementById("pin").value;

if(users[u] === p){
document.getElementById("app").style.display="block";
load();
}else{
alert("Wrong PIN");
}
}

async function save(){
let val = document.getElementById("entry").value;
await addDoc(collection(db,"entries"),{
text: val,
time: Date.now()
});
}

function load(){
onSnapshot(collection(db,"entries"),snap=>{
let html="";
snap.forEach(d=>{
html += `<li>${d.data().text}</li>`;
});
document.getElementById("list").innerHTML=html;
});
}
