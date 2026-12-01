console.log("holaa pagina web");
console.log(2 + 3);
const titulo = "hacer tareas";
let contador = 0;

// La lista de tareas
const tareas = [
  { titulo: "Comprar café", prioridad: "alta", estado: "pendiente" },
  { titulo: "Leer", prioridad: "baja", estado: "completada" },
];

// Comprobar si el título es válido
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

// Crear una tarea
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

  return true;
}

// Contar las tareas pendientes
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Mostrar todas las tareas
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

// Pruebas para comprobar que funciona
listar();

console.log(crearTarea("Preparar informe", "media"));

listar();

console.log(crearTarea("ab", "baja"));

console.log(contarPendientes());
