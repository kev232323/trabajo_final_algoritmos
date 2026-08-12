const Usuario = require('./Usuario')

class Atleta extends Usuario {
  constructor(id, tipoDocumento, numeroDocumento, nombreCompleto, edad, sexo, comuna, barrio, direccion, telefonos = [], redesSociales = [], username = '', password = '', padreAcudiente = null) {
    super(id, tipoDocumento, numeroDocumento, nombreCompleto, edad, sexo, comuna, barrio, direccion, telefonos, redesSociales, 'atleta', username, password, padreAcudiente)
    this.equipoId = null
    this.horasEntrenadas = 0
    this.puntosExperiencia = 0
  }

  getEquipoId() { return this.equipoId }
  setEquipoId(v) { this.equipoId = v }

  getHorasEntrenadas() { return this.horasEntrenadas }
  setHorasEntrenadas(v) { this.horasEntrenadas = v }
  addHorasEntrenadas(h) { this.horasEntrenadas += h }

  getPuntosExperiencia() { return this.puntosExperiencia }
  setPuntosExperiencia(v) { this.puntosExperiencia = v }
  addPuntosExperiencia(p) { this.puntosExperiencia += p }

  toJSON() {
    const base = super.toJSON()
    return Object.assign(base, { equipoId: this.equipoId, horasEntrenadas: this.horasEntrenadas, puntosExperiencia: this.puntosExperiencia })
  }
}

module.exports = Atleta
