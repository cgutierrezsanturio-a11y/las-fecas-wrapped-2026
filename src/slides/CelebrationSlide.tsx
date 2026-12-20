import { useEffect } from 'react'
import { CELEBRATION } from '../data'
import { burst } from '../celebrate'

type CelebrationSlideProps = {
  colors: string[]
}

export function CelebrationSlide({ colors }: CelebrationSlideProps) {
  useEffect(() => {
    burst(colors)
  }, [colors])

  return (
    <div className="slide-frame celeb-frame">
      <div className="col-main">
        <p className="kicker">El momento más festejado</p>
        <h2 className="slide-title">Quedó en Rappi y el grupo explotó</h2>
        <p className="lede">
          {CELEBRATION.date} · {CELEBRATION.time}
        </p>
        <div className="bonus">
          {CELEBRATION.jumped} saltaron al instante. Menciones de honor: la carrera
          que corrieron juntas Pili y Celi (23/08) y la casa nueva de Magui (02/08).
        </div>
      </div>
      <div className="col-side chat-side">
        <div className="stack">
          <div className="bubble">
            <span className="who">Magui</span>
            {CELEBRATION.magui.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          {CELEBRATION.replies.map((reply, index) => (
            <div
              className={`bubble ${index % 2 === 0 ? 'me' : ''}`}
              key={reply}
              style={{ animationDelay: `${0.12 + index * 0.12}s` }}
            >
              <p>{reply}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
