import React, { useState, useEffect } from 'react'
import CharacterCard from './components/CharacterCard.jsx'

export default function App() {
  const [chars, setChars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(null)
  const [hasNext, setHasNext] = useState(false)
  const [hasPrev, setHasPrev] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    async function load() {
      try {
        setLoading(true)
        const url = `https://thesimpsonsapi.com/api/characters?page=${page}`
        const res = await fetch(url, { signal: ctrl.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        // Normalizar distintos formatos de respuesta.
        let list = []
        if (Array.isArray(data)) {
          list = data
          setPages(null)
          setHasNext(false)
          setHasPrev(false)
        } else if (data && Array.isArray(data.results)) {
          list = data.results
          setPages(data.pages ?? null)
          setHasNext(Boolean(data.next))
          setHasPrev(Boolean(data.prev))
        } else if (data && Array.isArray(data.data)) {
          list = data.data
          setPages(null)
          setHasNext(false)
          setHasPrev(false)
        } else if (data && typeof data === 'object') {
          list = [data]
          setPages(null)
          setHasNext(false)
          setHasPrev(false)
        }

        // Construir campos uniformes: id, name, image, quote.
        // Usar CDN según documentación: https://cdn.thesimpsonsapi.com/{size}{image_path}
        const CDN_BASE = 'https://cdn.thesimpsonsapi.com'
        const SIZE = '500'
        const normalized = list.map((it) => {
          const portrait = it.portrait_path || it.image || it.imageUrl || null
          const image = portrait
            ? portrait.startsWith('http')
              ? portrait
              : `${CDN_BASE}/${SIZE}${portrait}`
            : null
          const quote = Array.isArray(it.phrases) && it.phrases.length ? it.phrases[0] : it.quote || null
          return {
            id: it.id ?? it.name,
            name: it.name ?? it.character ?? 'Unknown',
            image,
            quote,
            raw: it,
          }
        })

        setChars(normalized.slice(0, 20))
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => ctrl.abort()
  }, [page])

  return (
    <div className="app">
      <header>
        <h1>API Simpsons — Personajes</h1>
      </header>

      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="pagination-controls" style={{display:'flex',gap:8,alignItems:'center',margin:'12px 0'}}>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={!hasPrev && page === 1}>Prev</button>
        <div style={{minWidth:160}}>
          Página {page}{pages ? ` / ${pages}` : ''}
        </div>
        <button onClick={() => setPage((p) => p + 1)} disabled={!hasNext && Boolean(pages)}>Next</button>
      </div>

      <main>
        <div className="grid">
          {chars.map((c, i) => (
            <CharacterCard key={`${c.id ?? c.name ?? 'char'}-${i}`} character={c} />
          ))}
        </div>
      </main>
    </div>
  )
}
