
console.log("holaa pagina web");
console.log(2 + 3);

/* Lista de tareas */
let tareas = [];

/* Seleccionar los elementos del HTML */
const lista = document.querySelector("#lista-tareas");
const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoDescripcion = document.querySelector("#descripcion");
const campoFecha = document.querySelector("#fecha");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");

/* Comprobar si el título es válido */
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

/* Cargar las tareas desde SQLite */
async function cargarTareas() {
  try {
    const respuesta = await fetch("/api/actividades");

    if (!respuesta.ok) {
      throw new Error("No se pudieron cargar las tareas.");
    }

    const datos = await respuesta.json();

    tareas = datos.map(tarea => ({
      ...tarea,
      estado: tarea.estado.toLowerCase() === "completada"
        ? "Completada"
        : "Pendiente"
    }));

    renderTareas();

  } catch (error) {
    console.error(error);
    if (aviso) aviso.textContent = "Error al cargar las tareas.";
  }
}

/* Crear u
/* Crear una tarea */
async function crearTarea(titulo, descripcion, prioridad, fecha) {
  if (!esTituloValido(titulo)) return false;

  try {


    const respuesta = await fetch("/api/actividades", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        titulo,
        descripcion,
        prioridad,
        fecha
      })
    });

    if (!respuesta.ok) {
      const error = await respuesta.json();
      throw new Error(error.error || "No se pudo guardar la tarea.");
    }

    await cargarTareas();
    return true;

  } catch (error) {
    console.error(error);
    aviso.textContent = error.message;
    return false;
  }
}

/* Contar las tareas pendientes */
function contarPendientes() {
  return tareas.filter(t => t.estado === "Pendiente").length;
}

/* Contar las tareas completadas */
function contarCompletadas() {
  return tareas.filter(t => t.estado === "Completada").length;
}

/* Actualizar los contadores */
function actualizarContador() {
  const total = document.querySelector("#total-tareas");
  const pendientes = document.querySelector("#pendientes-tareas");
  const completadas = document.querySelector("#completadas-tareas");

  if (total) total.textContent = tareas.length;
  if (pendientes) pendientes.textContent = contarPendientes();
  if (completadas) completadas.textContent = contarCompletadas();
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

  for (const tarea of tareas) {
    const li = document.createElement("li");
    li.classList.add("tarea");
    li.dataset.id = tarea.id;

    const titulo = document.createElement("h3");
    titulo.textContent = tarea.titulo;

    const descripcion = document.createElement("p");
    descripcion.textContent = "Descripción: " + (tarea.descripcion || "Sin descripción");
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

    const completar = document.createElement("button");
    completar.textContent =
      tarea.estado === "Completada" ? "Desmarcar" : "Completar";
    completar.classList.add("completar");
    completar.type = "button";

    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");
    borrar.type = "button";

    li.append(titulo, descripcion, prioridad, fecha, estado, completar, borrar);
    lista.append(li);
  }
}

/* Agregar tareas desde el formulario */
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
      campoDescripcion.value.trim(),
      campoPrioridad.value,
      campoFecha.value
    );

    if (!guardada) return;

    campoTitulo.value = "";
    campoFecha.value = "";
    campoDescripcion.value = "";

    aviso.textContent = "¡Tarea agregada correctamente!";
  });
}

/* Completar, desmarcar y borrar tareas */
if (lista) {
  lista.addEventListener("click", async (e) => {
    const li = e.target.closest("li.tarea");
    if (!li) return;

    const id = Number(li.dataset.id);
    const tarea = tareas.find(t => Number(t.id) === id);
    if (!tarea) return;

    if (e.target.classList.contains("completar")) {
      const nuevoEstado =
        tarea.estado === "Pendiente" ? "completada" : "pendiente";

      try {
        const respuesta = await fetch(`/api/actividades/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ estado: nuevoEstado })
        });

        if (!respuesta.ok) throw new Error("No se pudo actualizar la tarea.");

        await cargarTareas();

      } catch (error) {
        console.error(error);
        aviso.textContent = "Error al actualizar la tarea.";
      }
    }

    if (e.target.classList.contains("borrar")) {
      try {
        const respuesta = await fetch(`/api/actividades/${id}`, {
          method: "DELETE"
        });

        if (!respuesta.ok) throw new Error("No se pudo eliminar la tarea.");

        await cargarTareas();

      } catch (error) {
        console.error(error);
        aviso.textContent = "Error al borrar la tarea.";
      }
    }
  });
}

/* Cargar las tareas al iniciar */
cargarTareas();

/* 20/12/2026: Panel de actividades */
