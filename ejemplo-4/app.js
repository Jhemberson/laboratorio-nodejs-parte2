import express from "express";

const app = express();

app.use(express.json());

//datos de usuarios
let usuarios = [
    { id: 1, nombre: "Juan" },
    { id: 2, nombre: "Ana" }
];

// GET:obtener todos los usuarios
app.get("/usuarios", (req, res) => {
    res.json(usuarios);
});

// GET:obtnerusuario por ID
app.get("/usuarios/:id", (req, res) => {

    const usuarioId = parseInt(req.params.id);

    const usuario = usuarios.find(
        (u) => u.id === usuarioId
    );

    if (!usuario) {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    res.json(usuario);
});

// POST:crear un nuevo usuario
app.post("/usuarios", (req, res) => {

    const { nombre } = req.body || {};

    if (!nombre || typeof nombre !== "string") {
        return res.status(400).json({
            error: "El nombre es obligatorio"
        });
    }

    const nuevoUsuario = {
        id: Math.max(0, ...usuarios.map(u => u.id)) + 1,
        nombre: nombre
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json(nuevoUsuario);
});

// PUT:actualizar un usuario
app.put("/usuarios/:id", (req, res) => {

    const usuarioId = parseInt(req.params.id);

    const { nombre } = req.body || {};

    const usuarioIndex = usuarios.findIndex(
        (u) => u.id === usuarioId
    );

    if (usuarioIndex === -1) {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    if (!nombre || typeof nombre !== "string") {
        return res.status(400).json({
            error: "El nombre es obligatorio"
        });
    }

    usuarios[usuarioIndex] = {
        id: usuarioId,
        nombre: nombre
    };

    res.json(usuarios[usuarioIndex]);
});

// DELETE:eliminar un usuario
app.delete("/usuarios/:id", (req, res) => {

    const usuarioId = parseInt(req.params.id);

    const usuarioIndex = usuarios.findIndex(
        (u) => u.id === usuarioId
    );

    if (usuarioIndex === -1) {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    usuarios.splice(usuarioIndex, 1);

    res.status(200).json({
        mensaje: "Usuario eliminado correctamente"
    });
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en: http://localhost:${PORT}`);
});


