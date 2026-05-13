const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Ruta para registrar alumnos
app.post('/api/alumnos', (req, res) => {
    // Cambiamos 'matricula' por 'registro'
    const { nombre, registro, semestre } = req.body;
    
    // Esto aparecerá en tu terminal como evidencia
    console.log(`[Servidor de Arturo] Datos recibidos:`, req.body);

    // Validamos que vengan el nombre y el registro
    if (nombre && registro) {
        res.status(201).json({ 
            mensaje: `Alumno ${nombre} registrado con éxito en la Práctica 3` 
        });
    } else {
        res.status(400).json({ error: 'Faltan datos en el formulario' });
    }
});

app.listen(port, () => {
    console.log(`Servidor de Arturo ejecutándose en http://localhost:${port}`);
});