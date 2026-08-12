const Juego = require('../modelo/Juego')

class JuegoService {
  constructor() {
    this.juegos = []
    this.nextId = 1
  }

  createJuego(data) {
    const id = this.nextId++
    const j = new Juego(id, data.nombre, data.calificacionESRB || '', data.estudio || '', data.plataformas || [], data.numeroJugadores || 1, data.tipo || 'digital', data.totalExistencias || 0)
    this.juegos.push(j)
    return j
  }

  getById(id) { return this.juegos.find(j => j.getId() === id) }

  list() { return this.juegos }
}

module.exports = JuegoService
