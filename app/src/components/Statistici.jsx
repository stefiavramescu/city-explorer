export default function Statistici({ destinatii }) {
  const total = destinatii.length
  const vizitate = destinatii.filter((d) => d.vizitat).length
  const nevizitate = total - vizitate
  const zileTotale = destinatii.reduce((s, d) => s + d.zile, 0)

  return (
    <section className="statistici">
      <p>
        Total: <strong>{total}</strong> | Vizitate: <strong>{vizitate}</strong> | Nevizitate: <strong>{nevizitate}</strong> | Zile totale: <strong>{zileTotale}</strong>
      </p>
    </section>
  )
}
