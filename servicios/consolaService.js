const Consola = require('../modelo/Consola')

class ConsolaService {
  constructor() {
    this.consolas = []
    this.nextId = 1
  }

  createConsola(data) {
    const id = this.nextId++
    const c = new Consola(id, data.numeroSerie, data.nombre, data.totalExistentes || 1, data.ipAddress || '', data.macWired || '', data.macWireless || '', data.totalControles || 0, data.plataformaId || null)
    this.consolas.push(c)
    return c
  }

  getById(id) { return this.consolas.find(c => c.getId() === id) }

  list() { return this.consolas }
}

module.exports = ConsolaService
