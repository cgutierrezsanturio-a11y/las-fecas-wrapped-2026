import { useState } from 'react'
import { AWARDS } from '../data'

export function AwardsSlide() {
  const [open, setOpen] = useState(0)

  return (
    <div className="slide-frame">
      <p className="kicker">Los Premios Cariñosos 2026</p>
      <h2 className="slide-title">Y el Oscar es para...</h2>
      <p className="lede">Tocá una tarjeta. O scrolleá, que hay para todas.</p>
      <div className="award-list">
        {AWARDS.map((award, index) => (
          <button
            className={`award-card ${open === index ? 'active' : ''}`}
            key={award.title}
            type="button"
            onClick={() => setOpen(index)}
          >
            <span className="emoji">{award.emoji}</span>
            <span>
              <h3>{award.title}</h3>
              <div className="winner">{award.winner}</div>
              <p>{award.detail}</p>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
