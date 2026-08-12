class Juego {
  constructor(id, nombre, calificacionESRB = '', estudio = '', plataformas = [], numeroJugadores = 1, tipo = 'digital', totalExistencias = 0) {
    this.id = id
    this.nombre = nombre
    this.calificacionESRB = calificacionESRB
    this.estudio = estudio
    this.plataformas = plataformas
    this.numeroJugadores = numeroJugadores
    this.tipo = tipo
    this.totalExistencias = totalExistencias
  }

  getId() { return this.id }
  setId(v) { this.id = v }

  getNombre() { return this.nombre }
  setNombre(v) { this.nombre = v }

  getCalificacionESRB() { return this.calificacionESRB }
  setCalificacionESRB(v) { this.calificacionESRB = v }

  getEstudio() { return this.estudio }
  setEstudio(v) { this.estudio = v }

  getPlataformas() { return this.plataformas }
  setPlataformas(arr) { this.plataformas = arr }
  addPlataforma(pid) { if (!this.plataformas.includes(pid)) this.plataformas.push(pid) }

  getNumeroJugadores() { return this.numeroJugadores }
  setNumeroJugadores(v) { this.numeroJugadores = v }

  getTipo() { return this.tipo }
  setTipo(v) { this.tipo = v }

  getTotalExistencias() { return this.totalExistencias }
  setTotalExistencias(v) { this.totalExistencias = v }

  toJSON() { return { id: this.id, nombre: this.nombre, calificacionESRB: this.calificacionESRB, estudio: this.estudio, plataformas: this.plataformas, numeroJugadores: this.numeroJugadores, tipo: this.tipo, totalExistencias: this.totalExistencias } }
}

module.exports = Juego
