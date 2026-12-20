import { CELI_MENTIONS, RANKING, formatInt, formatPct } from '../data'

const TOP3 = RANKING.slice(0, 3)
const MEDALS = ['🥇', '🥈', '🥉']

export function RankingSlide() {
  const max = TOP3[0].messages

  return (
    <div className="slide-frame ranking-frame">
      <div className="col-main">
        <p className="kicker">El ranking oficial · Top 3</p>
        <h2 className="slide-title">Quién se cargó el grupo al hombro</h2>
        <div className="bonus">
          <strong>Dato bonus:</strong> Celi salió 6ta en mensajes pero fue la más
          arrobada con @ ({CELI_MENTIONS} veces). No habla tanto, pero sin ella no
          se decide nada.
        </div>
      </div>
      <div className="rank-list rank-list-top3">
        {TOP3.map((row, index) => (
          <div className={`rank-row rank-row-top3${index === 0 ? ' rank-first' : ''}`} key={row.name}>
            <strong className="rank-medal">{MEDALS[index]}</strong>
            <div>
              <div className="who">{row.name}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    ['--w' as string]: `${(row.messages / max) * 100}%`,
                    animationDelay: `${index * 0.12}s`,
                  }}
                />
              </div>
            </div>
            <div className="rank-meta">
              <b>{formatInt(row.messages)}</b>
              {formatPct(row.pct)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
