import { useState, useEffect } from 'react'
import {
  getDestinatii,
  postDestinatie,
  patchVizitat,
  stergeDestinatie,
} from './api/destinatii.js'
import {
  citesteSesiune,
  scrieSesiune,
  stergeSesiune,
} from './sesiune.js'
import PaginaAutentificare from './components/PaginaAutentificare.jsx'
import BaraCont from './components/BaraCont.jsx'
import FormularDestinatie from './components/FormularDestinatie.jsx'
import Statistici from './components/Statistici.jsx'
import PanouStatistici from './components/PanouStatistici.jsx'
import Cautare from './components/Cautare.jsx'
import Rezumat from './components/Rezumat.jsx'
import { getNevizitate, totalZile } from './utils/destinatii.js'
import ListaDestinatii from './components/ListaDestinatii.jsx'
import './App.css'

function explica(error) {
  if (error.message.includes('401')) {
    return 'Serverul a refuzat operația: sesiunea nu este valabilă.'
  }
  return `Operația nu a reușit: ${error.message}`
}

export default function App() {
  const [sesiune, setSesiune] = useState(citesteSesiune)
  const [destinatii, setDestinatii] = useState([])
  const [cautare, setCautare] = useState('')
  const [incarca, setIncarca] = useState(true)
  const [eroare, setEroare] = useState(null)
  const [mesajOperatie, setMesajOperatie] = useState(null)
  const [seTrimite, setSeTrimite] = useState(false)
  const [revizie, setRevizie] = useState(0)

  useEffect(() => {
    async function incarcaDate() {
      try {
        const date = await getDestinatii()
        setDestinatii(date)
      } catch (err) {
        setEroare(err.message)
      } finally {
        setIncarca(false)
      }
    }
    incarcaDate()
  }, [])

  function handleIntrare(token, email) {
    const noua = { rol: 'utilizator', email, token }
    scrieSesiune(noua)
    setSesiune(noua)
    setMesajOperatie(null)
  }

  function handleVizitator() {
    const noua = { rol: 'vizitator' }
    scrieSesiune(noua)
    setSesiune(noua)
    setMesajOperatie(null)
  }

  function handleIesire() {
    stergeSesiune()
    setSesiune(null)
    setMesajOperatie(null)
  }

  if (!sesiune) {
    return (
      <PaginaAutentificare
        onIntrare={handleIntrare}
        onVizitator={handleVizitator}
      />
    )
  }

  const autentificat = sesiune.rol === 'utilizator'

  async function handleAdauga(destinatieNoua) {
    setMesajOperatie(null)
    setSeTrimite(true)
    try {
      const creata = await postDestinatie(destinatieNoua, sesiune.token)
      setDestinatii((lista) => [...lista, creata])
      setRevizie((r) => r + 1)
      return true
    } catch (err) {
      setMesajOperatie(explica(err))
      return false
    } finally {
      setSeTrimite(false)
    }
  }

  async function handleToggle(id) {
    const tinta = destinatii.find((d) => d.id === id)
    if (!tinta) return
    setMesajOperatie(null)
    try {
      const actualizata = await patchVizitat(id, !tinta.vizitat, sesiune.token)
      setDestinatii((lista) =>
        lista.map((d) => (d.id === id ? actualizata : d))
      )
    } catch (err) {
      setMesajOperatie(explica(err))
    }
  }

  async function handleSterge(id) {
    setMesajOperatie(null)
    try {
      await stergeDestinatie(id, sesiune.token)
      setDestinatii((lista) => lista.filter((d) => d.id !== id))
      setRevizie((r) => r + 1)
    } catch (err) {
      setMesajOperatie(explica(err))
    }
  }

  const nevizitate = getNevizitate(destinatii)
  const filtrate = destinatii.filter(
    (d) =>
      d.oras.toLowerCase().includes(cautare.toLowerCase()) ||
      d.tara.toLowerCase().includes(cautare.toLowerCase())
  )

  return (
    <main className="app">
      <h1>City Explorer</h1>
      <BaraCont sesiune={sesiune} onIesire={handleIesire} />

      {mesajOperatie && <p className="poarta eroare">{mesajOperatie}</p>}

      {incarca && <p className="info">Se încarcă destinațiile...</p>}
      {eroare && <p className="eroare">Eroare: {eroare}</p>}

      {!incarca && !eroare && (
        <>
          <Rezumat total={destinatii.length} nevizitate={nevizitate.length} zile={totalZile(nevizitate)} />

          {autentificat ? (
            <FormularDestinatie onAdd={handleAdauga} seTrimite={seTrimite} />
          ) : (
            <p className="doar-citire">
              Ești vizitator. Intră în cont ca să adaugi, să marchezi sau să
              ștergi destinații.
            </p>
          )}

          <Cautare valoare={cautare} onChange={setCautare} />

          <Statistici destinatii={destinatii} />
          <PanouStatistici revizie={revizie} />

          <ListaDestinatii
            destinatii={filtrate}
            onToggle={handleToggle}
            onSterge={handleSterge}
            autentificat={autentificat}
          />
        </>
      )}
    </main>
  )
}
