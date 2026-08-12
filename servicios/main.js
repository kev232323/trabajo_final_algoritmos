const UsuarioService = require('./usuarioService')
const EquipoService = require('./equipoService')
const TrofeoService = require('./trofeoService')
const JuegoService = require('./juegoService')
const PlataformaService = require('./plataformaService')
const ConsolaService = require('./consolaService')
const ControlService = require('./controlService')
const SesionService = require('./sesionService')

function main() {
  const usuarios = new UsuarioService()
  const equipos = new EquipoService()
  const trofeos = new TrofeoService()
  const juegos = new JuegoService()
  const plataformas = new PlataformaService()
  const consolas = new ConsolaService()
  const controles = new ControlService()
  const sesiones = new SesionService()

  // Crear plataformas
  const plat1 = plataformas.createPlataforma({ nombre: 'PC', marca: 'GamingRig' })
  const plat2 = plataformas.createPlataforma({ nombre: 'PS5', marca: 'Sony' })

  // Crear juegos
  const juego1 = juegos.createJuego({ nombre: 'Valorant', calificacionESRB: 'T', estudio: 'Riot', plataformas: [plat1.getId()], numeroJugadores: 5, tipo: 'digital', totalExistencias: 10 })
  const juego2 = juegos.createJuego({ nombre: 'FIFA', calificacionESRB: 'E', estudio: 'EA', plataformas: [plat2.getId()], numeroJugadores: 1, tipo: 'fisico', totalExistencias: 5 })

  // Crear consolas y controles
  const consola1 = consolas.createConsola({ numeroSerie: 'SN-001', nombre: 'Consola-1', totalExistentes: 2, ipAddress: '192.168.1.10', macWired: '00:11:22:33:44:55', macWireless: '66:77:88:99:AA:BB', totalControles: 2, plataformaId: plat2.getId() })
  plataformas.getById(plat2.getId()).addConsola(consola1.getId())

  const control1 = controles.createControl({ numeroSerie: 'C-001', plataformaId: plat2.getId(), tipoControl: 'gamepad' })

  // Crear trofeos
  const t1 = trofeos.createTrofeo({ nombre: 'Campeon Local', puntosParaAdquirir: 100, juegoId: juego1.getId() })
  const t2 = trofeos.createTrofeo({ nombre: 'MVP', puntosParaAdquirir: 50, juegoId: juego1.getId() })

  // Crear usuarios
  const atleta1 = usuarios.createAtleta({ tipoDocumento: 'CC', numeroDocumento: '1001', nombreCompleto: 'Juan Perez', edad: 20, sexo: 'M', comuna: 'Comuna 1', barrio: 'Bello', direccion: 'Calle 1', username: 'juanp' })
  const atleta2 = usuarios.createAtleta({ tipoDocumento: 'CC', numeroDocumento: '1002', nombreCompleto: 'Ana Gomez', edad: 19, sexo: 'F', comuna: 'Comuna 2', barrio: 'Laureles', direccion: 'Calle 2', username: 'anag' })
  const entrenador = usuarios.createEntrenador({ tipoDocumento: 'CC', numeroDocumento: '2001', nombreCompleto: 'Carlos Entr', edad: 30, sexo: 'M', comuna: 'Comuna 3', barrio: 'Poblado', direccion: 'Calle 3', especialidad: 'FPS', username: 'carlos' })

  // Crear equipo y asignar atletas
  const equipoA = equipos.createEquipo({ nombre: 'Los Rojos', juegoId: juego1.getId() })
  equipos.addJugador(equipoA.getId(), atleta1.getId())
  equipos.addJugador(equipoA.getId(), atleta2.getId())
  usuarios.assignAtletaToEquipo(atleta1.getId(), equipoA.getId())
  usuarios.assignAtletaToEquipo(atleta2.getId(), equipoA.getId())

  // Asignar trofeos
  usuarios.assignTrofeo(atleta1.getId(), t2)
  equipos.assignTrofeo(equipoA.getId(), t1)

  // Agendar sesión para el equipo
  const ses1 = sesiones.scheduleSesion({ fechaAgendamiento: '2026-09-01', horaInicio: '10:00', horaFin: '12:00', juegoId: juego1.getId(), arbitroId: entrenador.getId(), participanteIds: [equipoA.getId()], tipoParticipante: 'equipo' })

  // Cerrar sesión y asignar puntos (puntos por hora = 10)
  sesiones.closeSesion(ses1.getId())
  sesiones.assignExperience(ses1.getId(), 10, id => usuarios.getById(id), id => equipos.getById(id))

  // Agendar sesión para atleta individual
  const ses2 = sesiones.scheduleSesion({ fechaAgendamiento: '2026-09-02', horaInicio: '14:00', horaFin: '15:30', juegoId: juego1.getId(), arbitroId: entrenador.getId(), participanteIds: [atleta1.getId()], tipoParticipante: 'atleta' })
  sesiones.closeSesion(ses2.getId())
  sesiones.assignExperience(ses2.getId(), 10, id => usuarios.getById(id), id => equipos.getById(id))

  // Mostrar resumen
  console.log('--- Resumen de datos ---')
  console.log('Usuarios:', usuarios.list().map(u => u.toJSON()))
  console.log('Equipos:', equipos.list().map(e => e.toJSON()))
  console.log('Trofeos:', trofeos.list().map(t => t.toJSON()))
  console.log('Juegos:', juegos.list().map(j => j.toJSON()))
  console.log('Plataformas:', plataformas.list().map(p => p.toJSON()))
  console.log('Consolas:', consolas.list().map(c => c.toJSON()))
  console.log('Controles:', controles.list().map(c => c.toJSON()))
  console.log('Sesiones:', sesiones.list().map(s => s.toJSON()))
}

if (require.main === module) main()

module.exports = main
