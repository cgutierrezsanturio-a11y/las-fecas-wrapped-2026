import { CELI_MENTIONS, RANKING, formatInt, formatPct } from '../data'

export function RankingSlide() {
  const max = RANKING[0].messages

  return (
    <div className="slide-frame">
      <p className="kicker">El ranking oficial</p>
      <h2 className="slide-title">Quién se cargó el grupo al hombro</h2>
      <div className="rank-list">
        {RANKING.map((row, index) => (
          <div className="rank-row" key={row.name}>
            <strong>{index + 1}</strong>
            <div>
              <div className="who">{row.name}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    ['--w' as string]: `${(row.messages / max) * 100}%`,
                    animationDelay: `${index * 0.07}s`,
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
      <div className="bonus">
        <strong>Dato bonus:</strong> Celi salió 6ta en mensajes pero fue la más
        arrobada con @ ({CELI_MENTIONS} veces). No habla tanto, pero sin ella no
        se decide nada.
      </div>
    </div>
  )
}
