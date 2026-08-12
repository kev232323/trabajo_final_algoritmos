const Usuario = require('../modelo/Usuario')
const Atleta = require('../modelo/Atleta')
const Entrenador = require('../modelo/Entrenador')

class UsuarioService {
  constructor() {
    this.usuarios = []
    this.nextId = 1
  }

  createUsuario(data) {
    const id = this.nextId++
    const u = new Usuario(id, data.tipoDocumento, data.numeroDocumento, data.nombreCompleto, data.edad, data.sexo, data.comuna, data.barrio, data.direccion, data.telefonos || [], data.redesSociales || [], data.tipoUsuario || 'otro', data.username || '', data.password || '', data.padreAcudiente || null)
    this.usuarios.push(u)
    return u
  }

  createAtleta(data) {
    const id = this.nextId++
    const a = new Atleta(id, data.tipoDocumento, data.numeroDocumento, data.nombreCompleto, data.edad, data.sexo, data.comuna, data.barrio, data.direccion, data.telefonos || [], data.redesSociales || [], data.username || '', data.password || '', data.padreAcudiente || null)
    this.usuarios.push(a)
    return a
  }

  createEntrenador(data) {
    const id = this.nextId++
    const e = new Entrenador(id, data.tipoDocumento, data.numeroDocumento, data.nombreCompleto, data.edad, data.sexo, data.comuna, data.barrio, data.direccion, data.telefonos || [], data.redesSociales || [], data.especialidad || '', data.username || '', data.password || '')
    this.usuarios.push(e)
    return e
  }

  getById(id) { return this.usuarios.find(u => u.getId() === id) }

  update(id, patch) {
    const u = this.getById(id)
    if (!u) return null
    Object.keys(patch).forEach(k => {
      const setter = 'set' + k.charAt(0).toUpperCase() + k.slice(1)
      if (typeof u[setter] === 'function') u[setter](patch[k])
      else u[k] = patch[k]
    })
    return u
  }

  list() { return this.usuarios }

  assignTrofeo(usuarioId, trofeo) {
    const u = this.getById(usuarioId)
    if (u) u.addTrofeo(trofeo)
    return u
  }

  assignAtletaToEquipo(atletaId, equipoId) {
    const a = this.getById(atletaId)
    if (!a) return null
    a.setEquipoId(equipoId)
    return a
  }
}

module.exports = UsuarioService
