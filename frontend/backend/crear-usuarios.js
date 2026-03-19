const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb+srv://usuario_javier:1234@ligadeportiva.k3karll.mongodb.net/?appName=LigaDeportiva";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function crearUsuariosDeJugadores() {
  try {
    await client.connect();
    const db = client.db('LigaDeportiva');
    
    console.log('Conectado a MongoDB');

    // 1. Obtener todos los equipos
    const equipos = await db.collection('Equipos').find().toArray();
    console.log(`Se encontraron ${equipos.length} equipos`);

    let usuariosCreados = 0;
    let usuariosExistentes = 0;

    // 2. Recorrer cada equipo
    for (const equipo of equipos) {
      console.log(`\n Procesando equipo: ${equipo.equipo}`);
      
      // 3. Recorrer cada jugador del equipo
      for (const nombreJugador of equipo.jugadores) {
        
        // 4. Verificar si el usuario ya existe
        const usuarioExistente = await db.collection('usuarios').findOne({ 
          usuario: nombreJugador 
        });

        if (usuarioExistente) {
          console.log(`Usuario ya existe: ${nombreJugador}`);
          usuariosExistentes++;
          continue;
        }

        // 5. Determinar el tipo de usuario
        const esCapitan = equipo.capitan === nombreJugador;
        const tipoUsuario = esCapitan ? 'capitan' : 'normal';

        // 6. Crear el nuevo usuario
        const nuevoUsuario = {
          usuario: nombreJugador,
          password: '123456',
          tipo: tipoUsuario,
          equipo: equipo.equipo,
          deporte: equipo.deporte,
          fechaRegistro: new Date()
        };

        // 7. Insertar en la base de datos
        await db.collection('usuarios').insertOne(nuevoUsuario);
        console.log(`Usuario creado: ${nombreJugador} (${tipoUsuario}) - Equipo: ${equipo.equipo}`);
        usuariosCreados++;
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log(`PROCESO COMPLETADO`);
    console.log(`Usuarios creados: ${usuariosCreados}`);
    console.log(`Usuarios ya existentes: ${usuariosExistentes}`);
    console.log('='.repeat(60));

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('\n Conexión cerrada');
  }
}

// Ejecutar el script
crearUsuariosDeJugadores();