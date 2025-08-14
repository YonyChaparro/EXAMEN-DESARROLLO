const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

let registros = [];

// Función de validación de email
function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Función de validación de contraseña
function validarPassword(password) {
    return /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password) && password.length >= 6;
}

// Endpoint POST /registro
app.post('/registro', (req, res) => {
    const { nombre, apellido, email, comentarios, password } = req.body;

    // Validaciones
    if (!nombre || typeof nombre !== 'string') {
        return res.status(400).json({ error: "El nombre es obligatorio y debe ser un texto." });
    }
    if (!email || !validarEmail(email)) {
        return res.status(400).json({ error: "El email es obligatorio y debe tener un formato válido." });
    }
    if (!password || !validarPassword(password)) {
        return res.status(400).json({ error: "La contraseña debe tener mínimo 6 caracteres, una mayúscula, una minúscula y un número." });
    }
    if (comentarios && comentarios.length > 50) {
        return res.status(400).json({ error: "Los comentarios no pueden superar los 50 caracteres." });
    }

    // Guardar registro en memoria
    registros.push({ nombre, apellido, email, comentarios, password });

    return res.status(201).json({ mensaje: "Registro exitoso." });
});

// Endpoint GET /registros
app.get('/registros', (req, res) => {
    return res.json(registros);
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
