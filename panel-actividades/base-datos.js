// Importar SQLite
const Database = require("better-sqlite3");

// Crear o abrir la base de datos
const db = new Database("actividades.db");

// Crear la tabla de actividades
db.prepare(`
    CREATE TABLE IF NOT EXISTS actividades (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descripcion TEXT,
        prioridad TEXT,
        estado TEXT DEFAULT 'pendiente'
    )
`).run();
// Comprobar si existe la columna fecha
const columnas = db.prepare("PRAGMA table_info(actividades)").all();

const existeFecha = columnas.some(columna => columna.name === "fecha");

// Agregar fecha si todavía no existe
if (!existeFecha) {
    db.prepare("ALTER TABLE actividades ADD COLUMN fecha TEXT").run();
}

// Mensaje de confirmación
console.log("Base de datos creada correctamente.");

// Exportar la conexión
module.exports = db;