import { pool } from './db.js'

const TOTAL = 200_000
const LOT = 5_000

const tari = ['Spania', 'Italia', 'Franța', 'Grecia', 'Portugalia', 'Japonia', 'România', 'Germania']

console.log(`Se inserează ${TOTAL} de destinații...`)
const start = Date.now()

for (let i = 0; i < TOTAL; i += LOT) {
  const valori = []
  for (let j = 0; j < LOT; j++) {
    const nr = i + j + 1
    const oras = nr === 150_000 ? 'OrasTinta' : `Oras_${nr}`
    const tara = tari[nr % tari.length]
    const zile = (nr % 14) + 1
    const vizitat = nr % 3 === 0 ? 1 : 0
    valori.push([oras, tara, zile, vizitat])
  }
  await pool.query(
    'INSERT INTO destinatii (oras, tara, zile, vizitat) VALUES ?',
    [valori]
  )
}

console.log(`Gata în ${((Date.now() - start) / 1000).toFixed(2)} secunde.`)
await pool.end()