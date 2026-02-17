import React, { useState } from 'react'

const PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23eeeeee'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23888' font-size='20'>No image</text></svg>"

export default function CharacterCard({ character }) {
  const [src, setSrc] = useState(character.image || PLACEHOLDER)
  const occupation = character.raw?.occupation || character.occupation || ''
  const link = character.raw?.id ? `https://thesimpsonsapi.com/api/characters/${character.raw.id}` : '#'

  function handleError() {
    if (src !== PLACEHOLDER) setSrc(PLACEHOLDER)
  }

  return (
    <article className="card group">
      <a className="card-inner" href={link} target="_blank" rel="noreferrer">
        <div className="image-wrapper">
          <img src={src} alt={character.name} onError={handleError} />
        </div>

        <div className="card-body">
          <div className="name">{character.name}</div>
          {occupation && <div className="occupation">{occupation}</div>}
          {character.quote && <p className="quote">"{character.quote}"</p>}
        </div>
      </a>
    </article>
  )
}



