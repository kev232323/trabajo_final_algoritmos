const Control = require('../modelo/Control')

class ControlService {
  constructor() {
    this.controles = []
    this.nextId = 1
  }

  createControl(data) {
    const id = this.nextId++
    const c = new Control(id, data.numeroSerie, data.plataformaId || null, data.tipoControl || 'desconocido')
    this.controles.push(c)
    return c
  }

  getById(id) { return this.controles.find(c => c.getId() === id) }

  list() { return this.controles }
}

module.exports = ControlService
