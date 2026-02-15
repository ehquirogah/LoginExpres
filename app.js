import express from 'express'
import mysql from 'mysql2/promise'

const app = express()
const port = 3000

// Conexión a la base de datos
const connection = await mysql.createPool({
  host: 'localhost',
  user: 'root',
  database: 'login'
})

// Ruta principal
app.get('/login', async (req, res) => {
  try {
    // ✅ DEFINIR datos
    const { usuario, clave } = req.query

    console.log(usuario, clave)

    const [results] = await connection.query(
      'SELECT * FROM usuarios WHERE usuario = ? AND clave = ?',
      [usuario, clave]
    )

    if (results.length > 0) {
      res.status(200).send('Inicio de sesión correcto')
    } else {
      res.status(401).send('Usuario o clave incorrectos')
    }

  } catch (error) {
    console.error(error)
    res.status(500).send('Error en el servidor')
  }
})


// Ruta validar
app.get('/validar', (req, res) => {
  res.send('Sesión validada')
})

// Ruta de prueba
app.get('/test', (req, res) => {
  res.send('Servidor funcionando correctamente')
})

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`)
})
