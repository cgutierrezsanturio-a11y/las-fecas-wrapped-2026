import {
  DICTIONARY,
  HANGOUTS,
  SILENCE,
  TOTALS,
  formatInt,
  quizRank,
} from '../data'

type SummarySlideProps = {
  quizScore: number | null
  onRestart: () => void
  onReplayQuiz: () => void
}

export function SummarySlide({
  quizScore,
  onRestart,
  onReplayQuiz,
}: SummarySlideProps) {
  return (
    <div className="slide-frame">
      <p className="kicker">Para captura de pantalla</p>
      <div className="summary-card">
        <h2>las fecas 🌹</h2>
        <p className="lede" style={{ marginTop: 4 }}>
          Wrapped 2026
        </p>
        <div className="summary-grid">
          <div>
            <b>{formatInt(TOTALS.messages)}</b>
            <span>mensajes</span>
          </div>
          <div>
            <b>{formatInt(TOTALS.audios)}</b>
            <span>audios</span>
          </div>
          <div>
            <b>{HANGOUTS.attempts}</b>
            <span>intentos de juntada</span>
          </div>
          <div>
            <b>LPM ×{DICTIONARY.count}</b>
            <span>palabra del año</span>
          </div>
          <div>
            <b>{SILENCE.silentHours}h</b>
            <span>silencio Ecoparque</span>
          </div>
          <div>
            <b>Rappi</b>
            <span>festejado el 13/07</span>
          </div>
        </div>
        {quizScore !== null && (
          <p className="lede">
            Quiz: {quizScore}/8 · {quizRank(quizScore)}
          </p>
        )}
      </div>
      <div className="actions">
        <button className="cta" type="button" onClick={onRestart} style={{ animation: 'none' }}>
          Volver a empezar
        </button>
        <button className="ghost-btn" type="button" onClick={onReplayQuiz}>
          Jugar de nuevo
        </button>
      </div>
    </div>
  )
}
