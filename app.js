import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot,
  query,
  orderBy 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "PASTE",
  authDomain: "PASTE",
  projectId: "PASTE",
  storageBucket: "PASTE",
  messagingSenderId: "PASTE",
  appId: "PASTE"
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
loadData();
}else{
alert("Wrong PIN");
}
}

window.save = async function(){
let val = document.getElementById("entry").value;

if(!val){
alert("Enter value");
return;
}

await addDoc(collection(db,"entries"),{
text: val,
time: Date.now()
});

document.getElementById("entry").value="";
}

function loadData(){

const q = query(collection(db,"entries"), orderBy("time","desc"));

onSnapshot(q,(snapshot)=>{
let html="";

snapshot.forEach(doc=>{
html += `<li>${doc.data().text}</li>`;
});

document.getElementById("list").innerHTML=html;

});

}
