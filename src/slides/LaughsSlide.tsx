import { HANGOUTS, LAUGHS, formatPct } from '../data'
import { CountUp } from '../components/CountUp'

export function LaughsSlide() {
  return (
    <div className="slide-frame laughs-frame">
      <div className="col-main">
        <p className="kicker">Risas y juntadas fantasma</p>
        <h2 className="slide-title">El jajaja más largo del año</h2>
        <p className="lede">
          Récord de risa ({LAUGHS.chars} caracteres) · {LAUGHS.author} · {LAUGHS.date}
        </p>
        <p className="laugh">{LAUGHS.record}</p>
        <p className="lede">
          Tentada porque Cata Bocci se compró una tele de 75" en 12 cuotas (“todo
          por los jajas”). Pili: “Imax un poroto”.
        </p>
      </div>
      <div className="col-side">
        <div className="stat-grid">
          <div className="stat-card">
            <b>
              <CountUp value={LAUGHS.piliTotal} />
            </b>
            <span>risas de Pili, la que más se ríe en total</span>
          </div>
          <div className="stat-card">
            <b>{formatPct(LAUGHS.celiRate)}</b>
            <span>
              de los mensajes de Celi tienen risa (vs {formatPct(LAUGHS.piliRate)} de
              Pili)
            </span>
          </div>
        </div>
        <div className="bonus">
          <strong>
            <CountUp value={HANGOUTS.attempts} /> intentos
          </strong>{' '}
          de “nos tenemos que ver / organicemos” en {HANGOUTS.days} días. Ro tiró{' '}
          {HANGOUTS.roAttempts}. Hubo {HANGOUTS.polls} encuestas, incluida la mítica
          “cena hoy” de Magui: ganó “{HANGOUTS.pollWinner}” con {HANGOUTS.pollVotes}{' '}
          votos. Y Cata Quian: “Chicas estoy gaga, nos juntábamos hoy?”
        </div>
      </div>
    </div>
  )
}
