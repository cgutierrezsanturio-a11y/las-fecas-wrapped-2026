import { SILENCE } from '../data'
import { CountUp } from '../components/CountUp'

export function SilenceSlide() {
  return (
    <div className="slide-frame silence-frame">
      <div className="col-main">
        <p className="kicker">Plot twist grupal</p>
        <h2 className="slide-title">El silencio más largo del año</h2>
        <p className="lede">La tragedia del Ecoparque.</p>
        <div style={{ marginTop: 12 }}>
          <div className="big-num" style={{ fontSize: 34, lineHeight: 1.05 }}>
            <CountUp value={SILENCE.days} duration={700} /> días, {SILENCE.hours} horas
            y {SILENCE.minutes} minutos
          </div>
          <p className="lede" style={{ marginTop: 6 }}>
            Sin un solo mensaje, del {SILENCE.from} al {SILENCE.to}.
          </p>
        </div>
      </div>
      <div className="col-side chat-side">
        <div className="stack">
          {SILENCE.bubbles.map((bubble, index) => (
            <div
              className={`bubble ${index % 2 === 1 ? 'me' : ''}`}
              key={bubble.author}
              style={{ animationDelay: `${0.08 + index * 0.1}s` }}
            >
              <span className="who">{bubble.author}</span>
              <p>{bubble.text}</p>
            </div>
          ))}
        </div>
        <p className="pause">... {SILENCE.silentHours} horas de silencio absoluto ...</p>
        <div className="bubble me" style={{ animationDelay: '0.42s' }}>
          <span className="who">{SILENCE.breaker.author} · {SILENCE.to}</span>
          {SILENCE.breaker.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  )
}
