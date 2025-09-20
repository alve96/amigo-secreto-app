// Array para guardar los nombres de los amigos. Lo iniciamos vacío.
let listaDeAmigos = []; 

// Obtenemos los elementos de la página HTML usando su ID, para poder manipularlos.
const campoNombre = document.getElementById("nombreAmigo");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaNombresHTML = document.getElementById("listaNombres");
const btnSortear = document.getElementById("btnSortear");
const resultadoHTML = document.getElementById("resultadoAmigo");
const botonReiniciar = document.getElementById("btnReiniciar");

// --- Funciones principales de la aplicación ---

// Función para añadir un nombre a la lista
function agregarNombre() {
  const nombre = campoNombre.value.trim();

  if (nombre === "" || !isNaN(nombre)) {
    alert("¡No es un nombre válido! Por favor, ingrese un nombre.");
    return;
  }

  listaDeAmigos.push(nombre);

  const nuevoLi = document.createElement("li");
  nuevoLi.textContent = nombre;
  listaNombresHTML.appendChild(nuevoLi);

  campoNombre.value = "";
  
  btnAdicionar.classList.add("btn-success");
  setTimeout(() => {
    btnAdicionar.classList.remove("btn-success");
  }, 300);
}

// Función para realizar el sorteo
function sortearAmigo() {
  if (listaDeAmigos.length === 0) {
    resultadoHTML.innerHTML = "<p>El sorteo ha terminado. Se sortearon todos los nombres.</p>";
    return;
  }
  
  // Limpiamos el contenido anterior antes de mostrar el nuevo nombre
  resultadoHTML.innerHTML = "";
  
  const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
  const amigoSecreto = listaDeAmigos[indiceAleatorio];

  resultadoHTML.innerHTML += `<p>El amigo secreto es: ${amigoSecreto}</p>`;

  listaDeAmigos.splice(indiceAleatorio, 1);
}

// Función para reiniciar el sorteo y dejar todo como al principio.
function reiniciarSorteo() {
    listaDeAmigos = [];
    listaNombresHTML.innerHTML = '';
    resultadoHTML.innerHTML = '';
}

// --- Conectamos las funciones a los botones ---
btnAdicionar.addEventListener("click", agregarNombre);
btnSortear.addEventListener("click", sortearAmigo);
botonReiniciar.addEventListener("click", reiniciarSorteo);