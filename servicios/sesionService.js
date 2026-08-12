const Sesion = require('../modelo/SesionEntrenamiento')

class SesionService {
  constructor() {
    this.sesiones = []
    this.nextId = 1
  }

  scheduleSesion(data) {
    const id = this.nextId++
    const s = new Sesion(id, data.fechaAgendamiento, data.horaInicio, data.horaFin, data.juegoId, data.arbitroId, data.participanteIds || [], data.tipoParticipante || 'atleta')
    this.sesiones.push(s)
    return s
  }

  getById(id) { return this.sesiones.find(s => s.getId() === id) }

  cancelSesion(id) { const s = this.getById(id); if (s) s.cancel(); return s }
  closeSesion(id) { const s = this.getById(id); if (s) s.close(); return s }

  assignExperience(id, pointsPerHour, userLookup, teamLookup) {
    const s = this.getById(id)
    if (!s) return null
    s.assignExperiencePoints(pointsPerHour, userLookup, teamLookup)
    return s
  }

  list() { return this.sesiones }
}

module.exports = SesionService
