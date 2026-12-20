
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

// Consultar todas las actividades
app.get("/api/actividades", (req, res) => {
    const actividades = db.prepare(
        "SELECT * FROM actividades ORDER BY id DESC"
    ).all();

    res.json(actividades);
});

// Guardar una nueva actividad
app.post("/api/actividades", (req, res) => {
    const { titulo, prioridad, fecha } = req.body;

    if (
        typeof titulo !== "string" ||
        titulo.trim().length < 3 ||
        titulo.trim().length > 80
    ) {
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

// Actualizar el estado de una actividad
app.put("/api/actividades/:id", (req, res) => {
    const id = Number(req.params.id);
    const { estado } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Identificador no válido."
        });
    }

    if (!["pendiente", "completada"].includes(estado)) {
        return res.status(400).json({
            error: "Estado no válido."
        });
    }

    const resultado = db.prepare(`
        UPDATE actividades
        SET estado = ?
        WHERE id = ?
    `).run(estado, id);

    if (resultado.changes === 0) {
        return res.status(404).json({
            error: "Actividad no encontrada."
        });
    }

    res.json({
        mensaje: "Estado actualizado correctamente."
    });
});

// Eliminar una actividad
app.delete("/api/actividades/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Identificador no válido."
        });
    }

    const resultado = db.prepare(`
        DELETE FROM actividades
        WHERE id = ?
    `).run(id);

    if (resultado.changes === 0) {
        return res.status(404).json({
            error: "Actividad no encontrada."
        });
    }

    res.json({
        mensaje: "Actividad eliminada correctamente."
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});
