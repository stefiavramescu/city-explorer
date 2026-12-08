import { useState, useEffect } from 'react'
import { getStatistici } from '../api/statistici.js'

export default function PanouStatistici({ revizie }) {
  const [prag, setPrag] = useState('3')
  const [tara, setTara] = useState('')
  const [date, setDate] = useState({ destinatii: 0, zile: 0, medie: 0 })
  const [incarcare, setIncarcare] = useState(true)
  const [eroare, setEroare] = useState(null)

  useEffect(() => {
    const valoarePrag = Number(prag)
    if (!Number.isInteger(valoarePrag) || valoarePrag < 1) {
      return
    }

    async function incarca() {
      setIncarcare(true)
      setEroare(null)
      try {
        const rezultat = await getStatistici(valoarePrag, tara.trim())
        setDate(rezultat)
      } catch (err) {
        setEroare(err.message)
      } finally {
        setIncarcare(false)
      }
    }
    incarca()
  }, [prag, tara, revizie])

  return (
    <section className="panou">
      <h2>Statistici</h2>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.8rem' }}>
        <label>
          Cel puțin{' '}
          <input
            type="number"
            min="1"
            value={prag}
            onChange={(e) => setPrag(e.target.value)}
            style={{ width: '4rem' }}
          />{' '}
          zile
        </label>
        <label>
          Țara{' '}
          <input
            type="text"
            placeholder="toate"
            value={tara}
            onChange={(e) => setTara(e.target.value)}
          />
        </label>
      </div>

      {incarcare ? (
        <p>Se încarcă statisticile...</p>
      ) : eroare ? (
        <p className="eroare">{eroare}</p>
      ) : date.destinatii === 0 ? (
        <p className="gol">Nicio destinație nu îndeplinește criteriile.</p>
      ) : (
        <ul>
          <li>Destinații: {date.destinatii}</li>
          <li>Total zile: {date.zile}</li>
          <li>Media: {date.medie} zile</li>
        </ul>
      )}
    </section>
  )
}