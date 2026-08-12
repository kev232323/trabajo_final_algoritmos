class EquipoJuego {
  constructor(id, nombre, juegoId, horasJuego = 0) {
    this.id = id
    this.nombre = nombre
    this.juegoId = juegoId
    this.horasJuego = horasJuego
    this.jugadores = []
    this.trofeos = []
  }

  getId() { return this.id }
  setId(v) { this.id = v }

  getNombre() { return this.nombre }
  setNombre(v) { this.nombre = v }

  getJuegoId() { return this.juegoId }
  setJuegoId(v) { this.juegoId = v }

  getHorasJuego() { return this.horasJuego }
  setHorasJuego(v) { this.horasJuego = v }
  addHorasJuego(h) { this.horasJuego += h }

  getJugadores() { return this.jugadores }
  addJugador(atletaId) { if (!this.jugadores.includes(atletaId)) this.jugadores.push(atletaId) }
  removeJugador(atletaId) { this.jugadores = this.jugadores.filter(id => id !== atletaId) }

  getTrofeos() { return this.trofeos }
  addTrofeo(trofeo) { this.trofeos.push(trofeo) }
  removeTrofeo(trofeoId) { this.trofeos = this.trofeos.filter(t => t.getId ? t.getId() !== trofeoId : t !== trofeoId) }

  // Nivel del equipo: suma de trofeos (puntos) de sus jugadores y trofeos de equipo
  calculateNivel(userLookup) {
    // userLookup: function que dada un id devuelve un usuario
    let nivel = 0
    for (const pid of this.jugadores) {
      const p = userLookup(pid)
      if (p && p.getTrofeos) {
        nivel += p.getTrofeos().length
        if (p.getPuntosExperiencia) nivel += p.getPuntosExperiencia()
      }
    }
    nivel += this.trofeos.length
    return nivel
  }

  toJSON() { return { id: this.id, nombre: this.nombre, juegoId: this.juegoId, horasJuego: this.horasJuego, jugadores: this.jugadores, trofeos: this.trofeos.map(t => t.getId ? t.getId() : t) } }
}

module.exports = EquipoJuego
