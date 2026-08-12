const Usuario = require('./Usuario')

class Entrenador extends Usuario {
  constructor(id, tipoDocumento, numeroDocumento, nombreCompleto, edad, sexo, comuna, barrio, direccion, telefonos = [], redesSociales = [], especialidad = '', username = '', password = '') {
    super(id, tipoDocumento, numeroDocumento, nombreCompleto, edad, sexo, comuna, barrio, direccion, telefonos, redesSociales, 'entrenador', username, password)
    this.especialidad = especialidad
  }

  getEspecialidad() { return this.especialidad }
  setEspecialidad(v) { this.especialidad = v }

  toJSON() {
    const base = super.toJSON()
    return Object.assign(base, { especialidad: this.especialidad })
  }
}

module.exports = Entrenador
