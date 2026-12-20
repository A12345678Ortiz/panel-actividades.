// Importar Express
const express = require("express");

// Importar la base de datos
const db = require("./base-datos");

// Crear el servidor
const app = express();

// Configurar JSON
app.use(express.json());
// Mostrar los archivos de nuestra página web
app.use(express.static(__dirname));

// Comprobar que el servidor funciona
app.get("/api", (req, res) => {
    res.send("Servidor conectado correctamente.");
});

// Consultar las actividades
app.get("/api/actividades", (req, res) => {
    const actividades = db.prepare(
        "SELECT * FROM actividades"
    ).all();

    res.json(actividades);
});
// Guardar una nueva actividad
// Guardar una nueva actividad
app.post("/api/actividades", (req, res) => {

    const { titulo, prioridad, fecha } = req.body;

    if (!titulo || titulo.trim().length < 3 || titulo.trim().length > 80) {
        return res.status(400).json({
            error: "El título debe tener entre 3 y 80 caracteres."
        });
    }

    const resultado = db.prepare(`
        INSERT INTO actividades (titulo, prioridad, fecha)
        VALUES (?, ?, ?)
    `).run(
        titulo.trim(),
        prioridad || "media",
        fecha || null
    );

    res.status(201).json({
        mensaje: "Actividad guardada correctamente.",
        id: resultado.lastInsertRowid
    });

});
// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});