// practica1.js - Código JavaScript en archivo independiente  
alert("Error 404");

// practica2.js - Escritura directa y formatos de salto de línea document.write("Cabecera del <br> documento");
alert("Este sitio contiene cookies \n solo cookies esenciales");

// practica3.js - Declaración de variables y tipos de datos 
var edad = "Tengo 17 años" // Variable numérica (sin comillas) 
var Saludo = "Marcos Calvo."; // Variable de texto / String (con comillas) 
var esEstudiante = true; // Variable booleana (true o false)
document.write(Saludo);

//práctica4.js - Operaciones aritméticas y concatenación de cadenas
var precioProducto = 15;
var cantidadComprada = 3;
var costeTotal = precioProducto * cantidadComprada;

var resumen = " <br> El coste total de sus actividades es: " + costeTotal +" € por 3 horas";
document.write(resumen);

//práctica5.js - Captura de datos del usuario mediante promt
var nombreUsuario = prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida = " <br> Bienvenido/a a nuestra web, " +  nombreUsuario;
document.write(mensajeBienvenida);

// práctica7.js - Estructura condicional if / else 
var edadUsuario = parseInt(prompt("Indique su edad:" ));

if (edadUsuario >= 18) {
    document.write(".<br> Acceso total concedido: Eres mayor de edad.");
} else {
    document.write(".<br> Acceso restringido a pagos: Eres menor de edad.");
}

//práctica9.js - Definición de función ejecutada por el evento onclick function ejecutarMensaje() 
{
  alert("¡Estupendo! El botón ha ejecutado la función correctamente.");
}

   document.write(" Precio producto " + contador + "<br>");
// práctica10.js - Lectura de campos de texto de formularios HTML 
function escribe () {
var textoIngresado = document.getElementsByName('cuadro1')[0].value;
document.write("Has indicado que has elegido las actividades:" + textoIngresado);
}
