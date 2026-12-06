
const eventos = {}

export function subscribe(evento, callback) {
  if (!eventos[evento]) {
    eventos[evento] = new Set()
  }

  eventos[evento].add(callback)

  return () => {
    eventos[evento].delete(callback)
  }
}

export function emit(evento, dados) {
  if (!eventos[evento]) return

  eventos[evento].forEach((callback) => {
    callback(dados)
  })
}
