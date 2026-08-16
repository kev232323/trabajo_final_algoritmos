const UsuarioService = require('./usuarioService')
const EquipoService = require('./equipoService')
const TrofeoService = require('./trofeoService')
const JuegoService = require('./juegoService')
const PlataformaService = require('./plataformaService')
const ConsolaService = require('./consolaService')
const ControlService = require('./controlService')
const SesionService = require('./sesionService')

function seedData() {
  const usuarios = new UsuarioService()
  const equipos = new EquipoService()
  const trofeos = new TrofeoService()
  const juegos = new JuegoService()
  const plataformas = new PlataformaService()
  const consolas = new ConsolaService()
  const controles = new ControlService()
  const sesiones = new SesionService()

  // 10 inserts estáticos del modelo: 2 plataformas, 2 juegos, 3 usuarios, 1 equipo, 2 trofeos
  const plat1 = plataformas.createPlataforma({ nombre: 'PC', marca: 'GamingRig' })
  const plat2 = plataformas.createPlataforma({ nombre: 'PS5', marca: 'Sony' })

  const juego1 = juegos.createJuego({ nombre: 'Valorant', calificacionESRB: 'T', estudio: 'Riot', plataformas: [plat1.getId()], numeroJugadores: 5, tipo: 'digital', totalExistencias: 10 })
  const juego2 = juegos.createJuego({ nombre: 'FIFA 25', calificacionESRB: 'E', estudio: 'EA Sports', plataformas: [plat2.getId()], numeroJugadores: 1, tipo: 'fisico', totalExistencias: 7 })

  const atleta1 = usuarios.createAtleta({ tipoDocumento: 'CC', numeroDocumento: '1001', nombreCompleto: 'Juan Perez', edad: 20, sexo: 'M', comuna: 'Comuna 1', barrio: 'Bello', direccion: 'Calle 1', username: 'juanp', password: '123456' })
  const atleta2 = usuarios.createAtleta({ tipoDocumento: 'CC', numeroDocumento: '1002', nombreCompleto: 'Ana Gomez', edad: 19, sexo: 'F', comuna: 'Comuna 2', barrio: 'Laureles', direccion: 'Calle 2', username: 'anag', password: '123456' })
  const entrenador = usuarios.createEntrenador({ tipoDocumento: 'CC', numeroDocumento: '2001', nombreCompleto: 'Carlos Entr', edad: 30, sexo: 'M', comuna: 'Comuna 3', barrio: 'Poblado', direccion: 'Calle 3', especialidad: 'FPS', username: 'carlos', password: 'admin123' })

  const equipoA = equipos.createEquipo({ nombre: 'Los Rojos', juegoId: juego1.getId() })
  equipos.addJugador(equipoA.getId(), atleta1.getId())
  equipos.addJugador(equipoA.getId(), atleta2.getId())
  usuarios.assignAtletaToEquipo(atleta1.getId(), equipoA.getId())
  usuarios.assignAtletaToEquipo(atleta2.getId(), equipoA.getId())

  const t1 = trofeos.createTrofeo({ nombre: 'Campeon Local', puntosParaAdquirir: 100, juegoId: juego1.getId() })
  const t2 = trofeos.createTrofeo({ nombre: 'MVP', puntosParaAdquirir: 50, juegoId: juego1.getId() })
  usuarios.assignTrofeo(atleta1.getId(), t2)
  equipos.assignTrofeo(equipoA.getId(), t1)

  return {
    usuarios,
    equipos,
    trofeos,
    juegos,
    plataformas,
    consolas,
    controles,
    sesiones,
    datos: {
      plat1,
      plat2,
      juego1,
      juego2,
      atleta1,
      atleta2,
      entrenador,
      equipoA,
      t1,
      t2
    }
  }
}

module.exports = seedData
