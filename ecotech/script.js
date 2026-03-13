const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const email = document.getElementById("email").value;
const senha = document.getElementById("senha").value;

fetch("http://localhost:3000/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email: email,
senha: senha
})
})

.then(res => {

if(res.status === 200){
return res.json().then(data=>{
document.getElementById("mensagem").innerText = "Login válido";
});
}

if(res.status === 401){
document.getElementById("mensagem").innerText = "Credenciais inválidas";
}

})

.catch(()=>{
document.getElementById("mensagem").innerText = "Erro ao conectar com servidor";
});

});
