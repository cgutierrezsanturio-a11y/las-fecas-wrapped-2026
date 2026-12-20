import {
  FRIDAY_MESSAGES,
  SCHEDULE,
  WORK_HOURS_PCT,
  formatPct,
} from '../data'
import { CountUp } from '../components/CountUp'

export function ScheduleSlide() {
  return (
    <div className="slide-frame">
      <p className="kicker">El reloj del grupo</p>
      <h2 className="slide-title">Laburar? Mejor los viernes en el grupo</h2>
      <div className="stack">
        {SCHEDULE.map((slot, index) => (
          <div className="rank-row" key={slot.label} style={{ gridTemplateColumns: '1fr auto' }}>
            <div>
              <div className="who">
                {slot.label} · {slot.hours}
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    ['--w' as string]: `${slot.pct}%`,
                    animationDelay: `${index * 0.08}s`,
                  }}
                />
              </div>
            </div>
            <div className="rank-meta">
              <b>{formatPct(slot.pct)}</b>
            </div>
          </div>
        ))}
      </div>
      <div className="bonus" style={{ marginTop: 14 }}>
        <strong>{formatPct(WORK_HOURS_PCT)}</strong> del chat pasa en horario
        laboral (lun–vie de 9 a 18). El día oficial del grupo es el{' '}
        <strong>viernes</strong>:{' '}
        <strong>
          <CountUp value={FRIDAY_MESSAGES} />
        </strong>{' '}
        mensajes. Laburo who?
      </div>
    </div>
  )
}
