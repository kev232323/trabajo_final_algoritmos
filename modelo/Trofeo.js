class Trofeo {
  constructor(id, nombre, puntosParaAdquirir = 0, juegoId = null) {
    this.id = id
    this.nombre = nombre
    this.puntosParaAdquirir = puntosParaAdquirir
    this.juegoId = juegoId
  }

  getId() { return this.id }
  setId(v) { this.id = v }

  getNombre() { return this.nombre }
  setNombre(v) { this.nombre = v }

  getPuntosParaAdquirir() { return this.puntosParaAdquirir }
  setPuntosParaAdquirir(v) { this.puntosParaAdquirir = v }

  getJuegoId() { return this.juegoId }
  setJuegoId(v) { this.juegoId = v }

  toJSON() { return { id: this.id, nombre: this.nombre, puntosParaAdquirir: this.puntosParaAdquirir, juegoId: this.juegoId } }
}

module.exports = Trofeo
