const seedData = require('./datosEstaticos')

function main() {
  const data = seedData()
  const consolas = data.consolas ? data.consolas.list() : []
  const controles = data.controles ? data.controles.list() : []
  const sesiones = data.sesiones ? data.sesiones.list() : []

  console.log('--- Resumen de datos ---')
  console.log('Usuarios:', data.usuarios.list().map(u => u.toJSON()))
  console.log('Equipos:', data.equipos.list().map(e => e.toJSON()))
  console.log('Trofeos:', data.trofeos.list().map(t => t.toJSON()))
  console.log('Juegos:', data.juegos.list().map(j => j.toJSON()))
  console.log('Plataformas:', data.plataformas.list().map(p => p.toJSON()))
  console.log('Consolas:', consolas.map(c => c.toJSON()))
  console.log('Controles:', controles.map(c => c.toJSON()))
  console.log('Sesiones:', sesiones.map(s => s.toJSON()))
}

if (require.main === module) main()

module.exports = main
