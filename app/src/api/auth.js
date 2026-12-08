const API_URL = 'http://localhost:3000/api/auth'

export async function inregistrare(email, parola) {
  const response = await fetch(`${API_URL}/inregistrare`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, parola }),
  })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.eroare || `Eroare ${response.status}`)
  }
  return data
}

export async function autentificare(email, parola) {
  const response = await fetch(`${API_URL}/autentificare`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, parola }),
  })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.eroare || `Eroare ${response.status}`)
  }
  return data
}
