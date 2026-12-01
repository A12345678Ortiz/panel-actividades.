
console.log("holaa pagina web");
console.log(2 + 3);
const titulo = "hacer tareas";
let contador = 0;

/* La lista de tareas*/
const tareas = [
  { titulo: "aprender html", prioridad: "alta", estado: "pendiente" },
  { titulo: "aprender css", prioridad: "baja", estado: "completada" },
];

/* Seleccionar la lista del HTML*/
const lista = document.querySelector("#lista-tareas");

// Comprobar si el título es válido
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

/* Crear una tarea*/
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }

  tareas.push({
    titulo: titulo,
    prioridad: prioridad,
    estado: "pendiente"
  });

  renderTareas();

  return true;
}

/*Contar las tareas pendientes*/
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

/* Mostrar todas las tareas*/
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

/*modulo 4*/

/* Mostrar las tareas en la página*/
function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (const tarea of tareas) {
    const li = document.createElement("li");

    li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
    li.classList.add("tarea");

    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }

    lista.append(li);
  }
}

/* Pruebas para comprobar que funciona*/
listar();

console.log(crearTarea("Preparar informe", "media"));

listar();

console.log(crearTarea("ab", "baja"));

console.log(contarPendientes());

/* Mostrar las tareas al cargar la página*/
renderTareas();

