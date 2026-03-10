let nombreSesion = localStorage.getItem("sesion")

if(!nombreSesion){
window.location="login.html"
}

document.getElementById("bienvenida").innerHTML =
"Bienvenido " + nombreSesion


document.getElementById("formCita").addEventListener("submit", registrarCita)


function registrarCita(e){

e.preventDefault()

let nombre=document.getElementById("nombre").value
let correo=document.getElementById("correo").value
let fecha=document.getElementById("fecha").value
let hora=document.getElementById("hora").value

let cita = {
nombre:nombre,
correo:correo,
fecha:fecha,
hora:hora
}

let citas = JSON.parse(localStorage.getItem("citas")) || []

citas.push(cita)

localStorage.setItem("citas", JSON.stringify(citas))

alert("Cita registrada correctamente")

document.getElementById("formCita").reset()

}


function cerrarSesion(){

localStorage.removeItem("sesion")

window.location="login.html"

}