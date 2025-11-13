// Importamos los módulos necesarios
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

// Creamos la aplicación Express
const app = express();
const port = 3000;

// Middleware
app.use(cors()); // Permitir solicitudes desde el frontend (Vue)
app.use(bodyParser.json()); // Para procesar JSON en las solicitudes

// Configuramos la conexión a la base de datos MySQL
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', 
  database: 'escuela_proa'
});

connection.connect(error => {
  if (error) {
    console.error('Error al conectar a la base de datos:', error);
    return;
  }
  console.log('Conexión exitosa a la base de datos MySQL');
});

// Ruta para obtener todos los profesores
app.get('/api/profesores', (req, res) => {
  const query = 'SELECT * FROM profesores';
  
  connection.query(query, (error, results) => {
    if (error) {
      console.error('Error al obtener profesores:', error);
      return res.status(500).json({ error: 'Error al obtener profesores' });
    }
    
    // Procesamos los resultados para convertir las materias de string a array
    const profesores = results.map(profesor => {
      return {
        id: profesor.id,
        nombre: profesor.nombre,
        apellido: profesor.apellido,
        dni: profesor.dni,
        curso: profesor.curso,
        // Convertimos el string de materias a un array
        materias: profesor.materias ? profesor.materias.split(',') : [],
        documentacion: profesor.documentacion === 1 ? true : false
      };
    });
    
    res.json(profesores);
  });
});

// Ruta para crear un nuevo profesor
app.post('/api/profesores', (req, res) => {
  const { nombre, apellido, dni, curso, materias, documentacion } = req.body;
  
  // Convertimos el array de materias a un string separado por comas
  const materiasString = materias ? materias.join(',') : '';
  
  const query = 'INSERT INTO profesores (nombre, apellido, dni, curso, materias, documentacion) VALUES (?, ?, ?, ?, ?, ?)';
  const values = [nombre, apellido, dni, curso, materiasString, documentacion ? 1 : 0];
  
  connection.query(query, values, (error, results) => {
    if (error) {
      console.error('Error al insertar profesor:', error);
      return res.status(500).json({ error: 'Error al insertar profesor' });
    }
    
    res.status(201).json({ 
      id: results.insertId, 
      message: 'Profesor creado con éxito' 
    });
  });
});

// Ruta para eliminar un profesor
app.delete('/api/profesores/:id', (req, res) => {
  const profesorId = req.params.id;
  
  const query = 'DELETE FROM profesores WHERE id = ?';
  
  connection.query(query, [profesorId], (error) => {
    if (error) {
      console.error('Error al eliminar profesor:', error);
      return res.status(500).json({ error: 'Error al eliminar profesor' });
    }
    
    res.json({ message: 'Profesor eliminado con éxito' });
  });
});

// Ruta para actualizar un profesor
app.put('/api/profesores/:id', (req, res) => {
  const profesorId = req.params.id;
  const { nombre, apellido, dni, curso, materias, documentacion } = req.body;
  
  // Convertimos el array de materias a un string separado por comas
  const materiasString = materias ? materias.join(',') : '';
  
  const query = 'UPDATE profesores SET nombre = ?, apellido = ?, dni = ?, curso = ?, materias = ?, documentacion = ? WHERE id = ?';
  const values = [nombre, apellido, dni, curso, materiasString, documentacion ? 1 : 0, profesorId];
  
  connection.query(query, values, (error) => {
    if (error) {
      console.error('Error al actualizar profesor:', error);
      return res.status(500).json({ error: 'Error al actualizar profesor' });
    }
    
    res.json({ 
      message: 'Profesor actualizado con éxito' 
    });
  });
});

// Iniciamos el servidor
app.listen(port, () => {
  console.log(`Servidor Node.js ejecutándose en http://localhost:${port}`);
});