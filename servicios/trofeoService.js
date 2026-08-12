const Trofeo = require('../modelo/Trofeo')

class TrofeoService {
  constructor() {
    this.trofeos = []
    this.nextId = 1
  }

  createTrofeo(data) {
    const id = this.nextId++
    const t = new Trofeo(id, data.nombre, data.puntosParaAdquirir || 0, data.juegoId || null)
    this.trofeos.push(t)
    return t
  }

  getById(id) { return this.trofeos.find(t => t.getId() === id) }

  list() { return this.trofeos }
}

module.exports = TrofeoService
