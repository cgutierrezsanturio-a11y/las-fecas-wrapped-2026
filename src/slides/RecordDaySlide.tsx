import { BURST, RECORD_DAY, formatInt, formatPct } from '../data'
import { CountUp } from '../components/CountUp'

export function RecordDaySlide() {
  return (
    <div className="slide-frame">
      <p className="kicker">El chat en modo turbo</p>
      <h2 className="slide-title">El día que explotó, y la ráfaga récord</h2>
      <div className="stack">
        <div className="quote-card">
          <div className="when">Día récord · {RECORD_DAY.date}</div>
          <div className="big-num" style={{ fontSize: 52, marginTop: 6 }}>
            <CountUp value={RECORD_DAY.messages} />
          </div>
          <p>mensajes. El Papa León pasó a dos cuadras de lo de Cande y salió a verlo.</p>
          <p style={{ marginTop: 10, fontWeight: 700 }}>
            “{RECORD_DAY.quote}”
          </p>
          <cite>— {RECORD_DAY.author}</cite>
        </div>
        <div className="quote-card">
          <div className="when">
            Ráfaga más intensa · {BURST.date}, {BURST.time}
          </div>
          <p>
            <strong>
              {BURST.messages} mensajes en {BURST.seconds} segundos
            </strong>{' '}
            ({formatPct(BURST.rate).replace('%', '')} msgs/min).
          </p>
          <p>Magui mandando un tour entero de fotos y videos de su casa nueva.</p>
          <cite>{formatInt(BURST.messages)} msgs · casa nueva unlocked</cite>
        </div>
      </div>
    </div>
  )
}
