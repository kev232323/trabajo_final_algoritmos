class Plataforma {
  constructor(id, nombre, marca) {
    this.id = id
    this.nombre = nombre
    this.marca = marca
    this.consolas = []
  }

  getId() { return this.id }
  setId(v) { this.id = v }

  getNombre() { return this.nombre }
  setNombre(v) { this.nombre = v }

  getMarca() { return this.marca }
  setMarca(v) { this.marca = v }

  getConsolas() { return this.consolas }
  addConsola(cid) { if (!this.consolas.includes(cid)) this.consolas.push(cid) }
  removeConsola(cid) { this.consolas = this.consolas.filter(id => id !== cid) }

  toJSON() { return { id: this.id, nombre: this.nombre, marca: this.marca, consolas: this.consolas } }
}

module.exports = Plataforma
