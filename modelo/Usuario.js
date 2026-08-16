class Usuario {
  constructor(id, tipoDocumento, numeroDocumento, nombreCompleto, edad, sexo, comuna, barrio, direccion, telefonos = [], redesSociales = [], tipoUsuario = 'otro', username = '', password = '', padreAcudiente = null) {
    this.id = id
    this.tipoDocumento = tipoDocumento
    this.numeroDocumento = numeroDocumento
    this.nombreCompleto = nombreCompleto
    this.edad = edad
    this.sexo = sexo
    this.comuna = comuna
    this.barrio = barrio
    this.direccion = direccion
    this.telefonos = telefonos
    this.redesSociales = redesSociales
    this.tipoUsuario = tipoUsuario
    this.username = username
    this.password = password
    this.padreAcudiente = padreAcudiente
    this.trofeos = []
  }

  // Getters and setters
  getId() { return this.id }
  setId(v) { this.id = v }

  getTipoDocumento() { return this.tipoDocumento }
  setTipoDocumento(v) { this.tipoDocumento = v }

  getNumeroDocumento() { return this.numeroDocumento }
  setNumeroDocumento(v) { this.numeroDocumento = v }

  getNombreCompleto() { return this.nombreCompleto }
  setNombreCompleto(v) { this.nombreCompleto = v }

  getEdad() { return this.edad }
  setEdad(v) { this.edad = v }

  getSexo() { return this.sexo }
  setSexo(v) { this.sexo = v }

  getComuna() { return this.comuna }
  setComuna(v) { this.comuna = v }

  getBarrio() { return this.barrio }
  setBarrio(v) { this.barrio = v }

  getDireccion() { return this.direccion }
  setDireccion(v) { this.direccion = v }

  getTelefonos() { return this.telefonos }
  setTelefonos(arr) { this.telefonos = arr }
  addTelefono(t) { this.telefonos.push(t) }

  getRedesSociales() { return this.redesSociales }
  setRedesSociales(arr) { this.redesSociales = arr }
  addRedSocial(r) { this.redesSociales.push(r) }

  getTipoUsuario() { return this.tipoUsuario }
  setTipoUsuario(v) { this.tipoUsuario = v }

  getUsername() { return this.username }
  setUsername(v) { this.username = v }

  getPassword() { return this.password }
  setPassword(v) { this.password = v }

  getPadreAcudiente() { return this.padreAcudiente }
  setPadreAcudiente(v) { this.padreAcudiente = v }

  // Trofeos
  getTrofeos() { return this.trofeos }
  addTrofeo(trofeo) { this.trofeos.push(trofeo) }
  removeTrofeo(trofeoId) { this.trofeos = this.trofeos.filter(t => t.getId() !== trofeoId) }

  toJSON() {
    return {
      id: this.id,
      tipoDocumento: this.tipoDocumento,
      numeroDocumento: this.numeroDocumento,
      nombreCompleto: this.nombreCompleto,
      edad: this.edad,
      sexo: this.sexo,
      comuna: this.comuna,
      barrio: this.barrio,
      direccion: this.direccion,
      telefonos: this.telefonos,
      redesSociales: this.redesSociales,
      tipoUsuario: this.tipoUsuario,
      username: this.username,
      password: this.password,
      padreAcudiente: this.padreAcudiente,
      trofeos: this.trofeos.map(t => t.getId ? t.getId() : t)
    }
  }
}

module.exports = Usuario
