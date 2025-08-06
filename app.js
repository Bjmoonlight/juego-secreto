let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);


function asignarTextoElemento(elemento, texto) {
   let elementoHTML = document.querySelector(elemento);
   elementoHTML.innerHTML = texto;
}

function verificarIntento() {
   let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

   if (numeroDeUsuario === numeroSecreto) {
      asignarTextoElemento('p', `Felicidades, has adivinado el número secreto en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
      document.getElementById('reiniciar').removeAttribute('disabled');
   } else {
      if (numeroDeUsuario > numeroSecreto) {
         asignarTextoElemento('p', 'El número secreto es menor');
      } else {
         asignarTextoElemento('p', 'El número secreto es mayor');
      }
   }
   intentos++;
   limpiarCaja();
}

function condicionesIniciales() {
   asignarTextoElemento('h1', 'Juego del número secreto');
   asignarTextoElemento('p', `Adivina el número secreto entre 1 y ${numeroMaximo}`);
   numeroSecreto = generarNumeroSecreto();
   intentos = 1;
}

function limpiarCaja() {
   document.querySelector('#valorUsuario').value ='';
   }

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);
   //si ya sorteamos todos los numeros mostrar mensaje y cerrar el juego
   if (listaNumerosSorteados.length === numeroMaximo) {
      asignarTextoElemento('p', 'Ya se sortearon todos los números posibles.');
   } else {
         //si el numero generado esta incluido en la lista
      if (listaNumerosSorteados.includes(numeroGenerado)) {
      //llamar a la funcion de nuevo
         return generarNumeroSecreto();
      } else {
      //agregar el numero generado a la lista
      listaNumerosSorteados.push(numeroGenerado);
      return numeroGenerado;
   }
}     
}

function reinicarJuego() {
   //limpiar la caja
   limpiarCaja();
   //indicar mensaje de intervalos de numeros
   //generar el numero aleatorio
   //inicializar los intentos
   condicionesIniciales();
   //deshabilitar el boton de nuevo juego
   document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

condicionesIniciales();