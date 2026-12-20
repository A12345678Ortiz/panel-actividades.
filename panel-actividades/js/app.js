
console.log("holaa pagina web");
console.log(2 + 3);

/* Lista de tareas */
let tareas = [];

/* Cargar las tareas desde SQLite */
async function cargarTareas() {

  const respuesta = await fetch("/api/actividades");

  tareas = await respuesta.json();

  renderTareas();
}

/* Seleccionar la lista del HTML */
const lista = document.querySelector("#lista-tareas");

/* Comprobar si el título es válido */
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

/* Crear una tarea */
async function crearTarea(titulo, prioridad, fecha) {

  if (!esTituloValido(titulo)) {
    return false;
  }

  const respuesta = await fetch("/api/actividades", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      titulo: titulo,
      prioridad: prioridad,
      fecha: fecha
    })
  });

  if (!respuesta.ok) {
    return false;
  }

  await cargarTareas();

  return true;
}

/* Contar las tareas pendientes */
function contarPendientes() {
  return tareas.filter(t => t.estado === "Pendiente").length;
}
/*contar tareas completadas*/
/* Contar las tareas completadas */
function contarCompletadas() {
  return tareas.filter(t => t.estado === "Completada").length;
}

/* Actualizar el contador */
function actualizarContador() {

  const total = document.querySelector("#total-tareas");
  const pendientes = document.querySelector("#pendientes-tareas");
  const completadas = document.querySelector("#completadas-tareas");

  if (total) {
    total.textContent = tareas.length;
    pendientes.textContent = contarPendientes();
    completadas.textContent = contarCompletadas();
  }
}

/* Mostrar las tareas */
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

/* Mostrar las tareas en la página */
function renderTareas() {

  if (!lista) return;

  lista.innerHTML = "";
  actualizarContador();

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (let i = 0; i < tareas.length; i++) {

    const tarea = tareas[i];

    const li = document.createElement("li");
    li.classList.add("tarea");
    li.dataset.indice = i;

    const titulo = document.createElement("h3");
    titulo.textContent = tarea.titulo;

    const prioridad = document.createElement("p");
    prioridad.textContent = "Prioridad: " + tarea.prioridad;

    prioridad.classList.add("prioridad");

    if (tarea.prioridad === "alta") {
      prioridad.classList.add("prioridad-alta");
    } else if (tarea.prioridad === "media") {
      prioridad.classList.add("prioridad-media");
    } else {
      prioridad.classList.add("prioridad-baja");
    }
    const fecha = document.createElement("p");
    const fechaTexto = tarea.fecha
      ? tarea.fecha.split("-").reverse().join("/")
      : "Sin fecha";

    fecha.textContent = "Fecha de entrega: " + fechaTexto;

    const estado = document.createElement("p");
    estado.textContent = tarea.estado;
    estado.classList.add("estado");

    if (tarea.estado === "Completada") {
      li.classList.add("hecha");
    }

    /* Botón completar */
    const completar = document.createElement("button");
    completar.textContent = tarea.estado === "Completada" ? "Desmarcar" : "Completar";
    completar.classList.add("completar");
    completar.type = "button";

    /* Botón borrar */
    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");
    borrar.type = "button";

    li.append(titulo, prioridad, fecha, estado, completar, borrar);
    lista.append(li);
  }
}

/* Seleccionar los elementos del formulario */
const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoFecha = document.querySelector("#fecha");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");

/* Detectar cuando se envía el formulario */
if (formulario) {

  formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    aviso.textContent = "";

    const titulo = campoTitulo.value.trim();

    if (!esTituloValido(titulo)) {
      aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
      return;
    }

    const guardada = await crearTarea(
  titulo,
  campoPrioridad.value,
  campoFecha.value
);

if (!guardada) {
  aviso.textContent = "No se pudo guardar la tarea.";
  return;
}

    campoTitulo.value = "";
    campoFecha.value = "";

    aviso.textContent = "¡Tarea agregada correctamente!";

  });

}

/* Completar y borrar tareas */
if (lista) {

  lista.addEventListener("click", (e) => {

    const li = e.target.closest("li");

    if (!li) return;

    const indice = Number(li.dataset.indice);

    if (e.target.classList.contains("completar")) {

      if (tareas[indice].estado === "Pendiente") {
        tareas[indice].estado = "Completada";
      } else {
        tareas[indice].estado = "Pendiente";
      }

      guardarTareas();
      renderTareas();

    }

    if (e.target.classList.contains("borrar")) {

      tareas.splice(indice, 1);

      guardarTareas();
      renderTareas();

    }

  });

}

/* Cargar las tareas al iniciar */
renderTareas();

/*2/12/2026 hice mi panel de actividades apllicando conocimiento del curso de desarrollo web en el ITLA con el Maestro LUIS FORTUNA*/
