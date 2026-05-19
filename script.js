function notif(text,type){

const div=document.createElement("div");

div.className=`popup ${type}`;

div.innerText=text;

document.body.appendChild(div);

setTimeout(()=>{
div.remove();
},3000);

}

async function register(){

const username=document.getElementById("username").value;

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const req=await fetch('/register',{

method:'POST',

headers:{
'Content-Type':'application/json'
},

body:JSON.stringify({
username,
email,
password
})

});

const res=await req.json();

if(res.success){

notif(res.message,"success");

setTimeout(()=>{
location.href='login.html';
},1000);

}else{

notif(res.message,"error");

}

}

async function login(){

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const req=await fetch('/login',{

method:'POST',

headers:{
'Content-Type':'application/json'
},

body:JSON.stringify({
email,
password
})

});

const res=await req.json();

if(res.success){

localStorage.setItem("email",email);

notif(res.message,"success");

setTimeout(()=>{
location.href='home.html';
},1000);

}else{

notif(res.message,"error");

}

}
