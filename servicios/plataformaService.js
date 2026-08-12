const Plataforma = require('../modelo/Plataforma')

class PlataformaService {
  constructor() {
    this.plataformas = []
    this.nextId = 1
  }

  createPlataforma(data) {
    const id = this.nextId++
    const p = new Plataforma(id, data.nombre, data.marca)
    this.plataformas.push(p)
    return p
  }

  getById(id) { return this.plataformas.find(p => p.getId() === id) }

  list() { return this.plataformas }
}

module.exports = PlataformaService
