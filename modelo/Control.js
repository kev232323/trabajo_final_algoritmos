class Control {
  constructor(id, numeroSerie, plataformaId = null, tipoControl = 'desconocido') {
    this.id = id
    this.numeroSerie = numeroSerie
    this.plataformaId = plataformaId
    this.tipoControl = tipoControl
  }

  getId() { return this.id }
  setId(v) { this.id = v }

  getNumeroSerie() { return this.numeroSerie }
  setNumeroSerie(v) { this.numeroSerie = v }

  getPlataformaId() { return this.plataformaId }
  setPlataformaId(v) { this.plataformaId = v }

  getTipoControl() { return this.tipoControl }
  setTipoControl(v) { this.tipoControl = v }

  toJSON() { return { id: this.id, numeroSerie: this.numeroSerie, plataformaId: this.plataformaId, tipoControl: this.tipoControl } }
}

module.exports = Control
