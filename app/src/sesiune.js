const CHEIE = 'sesiune'

export function citesteSesiune() {
  try {
    return JSON.parse(localStorage.getItem(CHEIE))
  } catch {
    return null
  }
}

export function scrieSesiune(sesiune) {
  localStorage.setItem(CHEIE, JSON.stringify(sesiune))
}

export function stergeSesiune() {
  localStorage.removeItem(CHEIE)
}
