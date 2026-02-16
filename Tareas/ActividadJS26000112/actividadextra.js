var nombre = prompt("Ingrese su nombre:");
var carnet = prompt("Ingrese su número de carnet:");

function jugar() {

  var numeroComputadora = Math.floor(Math.random() * 9) + 1;

  var numeroUsuario = 0;
  while (numeroUsuario < 3 || numeroUsuario > 6) {
    numeroUsuario = parseInt(prompt("Ingrese un número entre 3 y 6:"));
  }

  var adivinanza = "";
  while (
    adivinanza !== "mayor" &&
    adivinanza !== "menor" &&
    adivinanza !== "igual"
  ) {
    adivinanza = prompt(
      "¿Su número es mayor, menor o igual al número de la computadora? Escriba: mayor, menor o igual"
    ).toLowerCase();
  }

  var resultado = "";
  if (
    (adivinanza === "mayor" && numeroUsuario > numeroComputadora) ||
    (adivinanza === "menor" && numeroUsuario < numeroComputadora) ||
    (adivinanza === "igual" && numeroUsuario === numeroComputadora)
  ) {
    resultado = "¡Ha adivinado!";
  } else {
    resultado = "No adivinó :(";
  }

  alert(
    "La computadora eligió " +
      numeroComputadora +
      ", usted eligió " +
      numeroUsuario +
      ". Su elección es " +
      adivinanza +
      ". " +
      resultado
  );

  var otraRonda = "";
  while (otraRonda !== "si" && otraRonda !== "no") {
    otraRonda = prompt("¿Desea jugar otra vez? SI / NO").toLowerCase();
  }

  if (otraRonda === "si") {
    jugar(); 
  } else {
    alert(
      "Gracias por jugar, " + nombre + ". Su número de carnet es: " + carnet
    );
  }
}
jugar();
