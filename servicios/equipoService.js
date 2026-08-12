const EquipoJuego = require('../modelo/EquipoJuego')

class EquipoService {
  constructor() {
    this.equipos = []
    this.nextId = 1
  }

  createEquipo(data) {
    const id = this.nextId++
    const e = new EquipoJuego(id, data.nombre, data.juegoId, data.horasJuego || 0)
    this.equipos.push(e)
    return e
  }

  getById(id) { return this.equipos.find(e => e.getId() === id) }

  addJugador(equipoId, atletaId) {
    const e = this.getById(equipoId)
    if (!e) return null
    e.addJugador(atletaId)
    return e
  }

  removeJugador(equipoId, atletaId) {
    const e = this.getById(equipoId)
    if (!e) return null
    e.removeJugador(atletaId)
    return e
  }

  assignTrofeo(equipoId, trofeo) {
    const e = this.getById(equipoId)
    if (!e) return null
    e.addTrofeo(trofeo)
    return e
  }

  list() { return this.equipos }
}

module.exports = EquipoService
