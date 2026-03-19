const express = require('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const uri = "mongodb+srv://usuario_javier:1234@ligadeportiva.k3karll.mongodb.net/?appName=LigaDeportiva";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db('LigaDeportiva');
    console.log("Conectado a MongoDB!");
  } catch (error) {
    console.error('Error conectando a MongoDB:', error);
  }
}
connectDB();

// Registrar usuario
app.post('/registro', async (req, res) => {
  try {
    const { usuario, password, tipo } = req.body;

    if (!usuario || !password || !tipo) {
      return res.status(400).json({ error: 'Faltan campos' });
    }

    const existe = await db.collection('usuarios').findOne({ usuario });
    if (existe) {
      return res.status(400).json({ error: 'Usuario ya existe' });
    }

    await db.collection('usuarios').insertOne({ usuario, password, tipo });
    res.status(201).json({ mensaje: 'Usuario registrado' });

  } catch (error) {
    res.status(500).json({ error: 'Error al registrar' });
  }
});

// Login
app.post('/login', async (req, res) => {
  try {
    const { usuario, password } = req.body;

    const usuarioEncontrado = await db.collection('usuarios').findOne({ usuario, password });

    if (!usuarioEncontrado) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    }

    res.status(200).json(usuarioEncontrado);

  } catch (error) {
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// Obtener equipos
app.get('/equipos', async (req, res) => {
  try {
    const equipos = await db.collection('Equipos').find().toArray();
    res.json(equipos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener equipos' });
  }
});

// Obtener partidos
app.get('/partidos', async (req, res) => {
  try {
    const partidos = await db.collection('Partidos').find().toArray();
    res.json(partidos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener partidos' });
  }
});

// Obtener árbitros
app.get('/arbitros', async (req, res) => {
  try {
    const arbitros = await db.collection('usuarios').find({ tipo: 'arbitro' }).toArray();
    res.json(arbitros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener árbitros' });
  }
});

//ADMINISTRADOR

// Crear partido
app.post('/partidos/crear', async (req, res) => {
  try {
    const { jornada, deporte, equipoLocal, equipoVisitante, arbitroId, fecha, ubicacion } = req.body;

    const nuevoPartido = {
      jornada: parseInt(jornada),
      deporte,
      equipoLocal,
      equipoVisitante,
      resultado: null,
      estado: 'pendiente',
      arbitroId,
      fecha,
      ubicacion
    };

    const resultado = await db.collection('Partidos').insertOne(nuevoPartido);
    
    res.status(201).json({ 
      mensaje: 'Partido creado',
      partido: { ...nuevoPartido, _id: resultado.insertedId }
    });

  } catch (error) {
    res.status(500).json({ error: 'Error al crear partido' });
  }
});

// Editar partido
app.put('/partidos/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    await db.collection('Partidos').updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );

    res.json({ mensaje: 'Partido actualizado' });

  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar' });
  }
});

//ÁRBITROS

// Obtener partidos de un árbitro
app.get('/partidos/arbitro/:arbitroId', async (req, res) => {
  try {
    const { arbitroId } = req.params;
    const partidos = await db.collection('Partidos').find({ arbitroId }).toArray();
    res.json({ partidos });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener partidos' });
  }
});

//USUARIOS

// Obtener partidos de un equipo
app.get('/partidos/equipo/:nombreEquipo', async (req, res) => {
  try {
    const { nombreEquipo } = req.params;
    const partidos = await db.collection('Partidos').find({
      $or: [
        { equipoLocal: nombreEquipo },
        { equipoVisitante: nombreEquipo }
      ]
    }).toArray();
    res.json({ partidos });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener partidos' });
  }
});

// Obtener información de un usuario
app.get('/usuario/:nombreUsuario', async (req, res) => {
  try {
    const { nombreUsuario } = req.params;
    const usuario = await db.collection('usuarios').findOne({ usuario: nombreUsuario });

    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    delete usuario.password;
    res.json(usuario);

  } catch (error) {
    res.status(500).json({ error: 'Error al obtener usuario' });
  }
});

// INICIAR SERVIDOR

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});