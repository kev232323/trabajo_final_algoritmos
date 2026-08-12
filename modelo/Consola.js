class Consola {
  constructor(id, numeroSerie, nombre, totalExistentes = 1, ipAddress = '', macWired = '', macWireless = '', totalControles = 0, plataformaId = null) {
    this.id = id
    this.numeroSerie = numeroSerie
    this.nombre = nombre
    this.totalExistentes = totalExistentes
    this.ipAddress = ipAddress
    this.macWired = macWired
    this.macWireless = macWireless
    this.totalControles = totalControles
    this.plataformaId = plataformaId
  }

  getId() { return this.id }
  setId(v) { this.id = v }

  getNumeroSerie() { return this.numeroSerie }
  setNumeroSerie(v) { this.numeroSerie = v }

  getNombre() { return this.nombre }
  setNombre(v) { this.nombre = v }

  getTotalExistentes() { return this.totalExistentes }
  setTotalExistentes(v) { this.totalExistentes = v }

  getIpAddress() { return this.ipAddress }
  setIpAddress(v) { this.ipAddress = v }

  getMacWired() { return this.macWired }
  setMacWired(v) { this.macWired = v }

  getMacWireless() { return this.macWireless }
  setMacWireless(v) { this.macWireless = v }

  getTotalControles() { return this.totalControles }
  setTotalControles(v) { this.totalControles = v }

  getPlataformaId() { return this.plataformaId }
  setPlataformaId(v) { this.plataformaId = v }

  toJSON() { return { id: this.id, numeroSerie: this.numeroSerie, nombre: this.nombre, totalExistentes: this.totalExistentes, ipAddress: this.ipAddress, macWired: this.macWired, macWireless: this.macWireless, totalControles: this.totalControles, plataformaId: this.plataformaId } }
}

module.exports = Consola
