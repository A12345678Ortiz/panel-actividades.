

console.log("holaa pagina web");
console.log(2 + 3);

/* La lista de tareas */
let tareas = [];

async function cargarTareas() {
  try {
   /* const respuesta = await fetch("datos/actividades.json");*/
    const respuesta = await fetch("/datos/actividades.json");
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar");
    }
    tareas = await respuesta.json();
    renderTareas();
  } catch (error) {
    aviso.textContent = "No se pudieron cargar las tareas. Intenta recargar.";
  }
}


/* Seleccionar la lista del HTML */
const lista = document.querySelector("#lista-tareas");

/* Comprobar si el título es válido */
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

/* Crear una tarea */
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    return false;
  }

  tareas.push({
    titulo: titulo,
    prioridad: prioridad,
    estado: "Pendiente"
  });

  renderTareas();

  return true;
}

/* Contar las tareas pendientes */
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

/* Mostrar todas las tareas */
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

/* Mostrar las tareas en la página */
function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];

    const li = document.createElement("li");

    li.textContent = `${tarea.titulo} (${tarea.prioridad}) `;
    li.classList.add("tarea");

    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }

    li.dataset.indice = i;

    /* Botón completar */
    const completar = document.createElement("button");
    completar.textContent = "Completar";
    completar.classList.add("completar");
    completar.type = "button";

    /* Botón borrar */
    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");
    borrar.type = "button";

    li.append(completar, borrar);
    lista.append(li);
  }
}

/* Seleccionar los elementos del formulario */
const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");

/* Detectar cuando se envía el formulario */
formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  aviso.textContent = "";

  const titulo = campoTitulo.value.trim();

  if (!esTituloValido(titulo)) {
    aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
    return;
  }

  crearTarea(titulo, campoPrioridad.value);

  campoTitulo.value = "";
});

/* Completar y borrar tareas */
lista.addEventListener("click", (e) => {
  const li = e.target.closest("li");

  if (!li) return;

  const indice = Number(li.dataset.indice);

  if (e.target.classList.contains("completar")) {
    tareas[indice].estado = "completada";
    renderTareas();
  }

  if (e.target.classList.contains("borrar")) {
    tareas.splice(indice, 1);
    renderTareas();
  }
});

/* Cargar las tareas al iniciar */
cargarTareas();

/*2/12/2026 hice mi panel de actividades apllicando conocimiento del curso de desarrollo web en el ITLA con el Maestro LUIS FORTUNA*/
