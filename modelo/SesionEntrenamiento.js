class SesionEntrenamiento {
  constructor(id, fechaAgendamiento, horaInicio, horaFin, juegoId, arbitroId, participanteIds = [], tipoParticipante = 'atleta') {
    this.id = id
    this.fechaAgendamiento = fechaAgendamiento // YYYY-MM-DD
    this.horaInicio = horaInicio // HH:MM
    this.horaFin = horaFin
    this.juegoId = juegoId
    this.arbitroId = arbitroId
    this.participanteIds = participanteIds
    this.tipoParticipante = tipoParticipante // 'atleta' o 'equipo'
    this.status = 'scheduled' // scheduled | cancelled | closed
  }

  getId() { return this.id }
  setId(v) { this.id = v }

  getFechaAgendamiento() { return this.fechaAgendamiento }
  setFechaAgendamiento(v) { this.fechaAgendamiento = v }

  getHoraInicio() { return this.horaInicio }
  setHoraInicio(v) { this.horaInicio = v }

  getHoraFin() { return this.horaFin }
  setHoraFin(v) { this.horaFin = v }

  getJuegoId() { return this.juegoId }
  setJuegoId(v) { this.juegoId = v }

  getArbitroId() { return this.arbitroId }
  setArbitroId(v) { this.arbitroId = v }

  getParticipanteIds() { return this.participanteIds }
  addParticipante(id) { if (!this.participanteIds.includes(id)) this.participanteIds.push(id) }
  removeParticipante(id) { this.participanteIds = this.participanteIds.filter(i => i !== id) }

  getTipoParticipante() { return this.tipoParticipante }
  setTipoParticipante(v) { this.tipoParticipante = v }

  getStatus() { return this.status }
  setStatus(v) { this.status = v }

  schedule() { this.status = 'scheduled'; return this }
  cancel() { this.status = 'cancelled'; return this }
  close() { this.status = 'closed'; return this }

  // Asignar puntos de experiencia: recibe una función para obtener atleta o equipo por id y asigna puntos
  assignExperiencePoints(pointsPerHour, userLookup, teamLookup) {
    // calcula horas según horaInicio/horaFin simplista
    const h1 = this.horaInicio.split(':').map(Number)
    const h2 = this.horaFin.split(':').map(Number)
    let horas = h2[0] + h2[1]/60 - (h1[0] + h1[1]/60)
    if (horas < 0) horas = 0

    const totalPoints = hoursToPoints(horas, pointsPerHour)
    if (this.tipoParticipante === 'atleta') {
      for (const aid of this.participanteIds) {
        const atleta = userLookup(aid)
        if (atleta && atleta.addPuntosExperiencia) atleta.addPuntosExperiencia(totalPoints)
      }
    } else if (this.tipoParticipante === 'equipo') {
      for (const tid of this.participanteIds) {
        const equipo = teamLookup(tid)
        if (equipo && equipo.getJugadores) {
          for (const pid of equipo.getJugadores()) {
            const atleta = userLookup(pid)
            if (atleta && atleta.addPuntosExperiencia) atleta.addPuntosExperiencia(totalPoints)
          }
        }
      }
    }
  }

  toJSON() { return { id: this.id, fechaAgendamiento: this.fechaAgendamiento, horaInicio: this.horaInicio, horaFin: this.horaFin, juegoId: this.juegoId, arbitroId: this.arbitroId, participanteIds: this.participanteIds, tipoParticipante: this.tipoParticipante, status: this.status } }
}

function hoursToPoints(horas, pointsPerHour) { return Math.round(horas * pointsPerHour) }

module.exports = SesionEntrenamiento
