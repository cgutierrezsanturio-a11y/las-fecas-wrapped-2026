import { useState } from 'react'
import { DICTIONARY, formatInt } from '../data'
import { CountUp } from '../components/CountUp'

export function DictionarySlide() {
  const [popped, setPopped] = useState<string | null>(null)

  return (
    <div className="slide-frame dict-frame">
      <div className="col-main">
        <p className="kicker">Diccionario Feca 2026</p>
        <h2 className="slide-title">La palabra del año</h2>
        <div className="hero-word">{DICTIONARY.hero}</div>
        <p className="lede">
          y variantes {DICTIONARY.variants}.{' '}
          <strong>
            <CountUp value={DICTIONARY.count} /> veces
          </strong>{' '}
          en {DICTIONARY.days} días. Cande sola metió {DICTIONARY.candeCount}.
        </p>
        <p className="hint dict-hint">{formatInt(DICTIONARY.count)} LPM después, seguimos enteras.</p>
      </div>
      <div className="col-side">
        <p className="lede dict-lede">Palabra marca registrada de cada una:</p>
        <div className="dict-list">
          {DICTIONARY.signatures.map((row) => (
            <div className="dict-row" key={row.name}>
              <b>{row.name}</b>
              <div className="pills">
                {row.words.map((word) => (
                  <button
                    className={`pill ${popped === word + row.name ? 'pop' : ''}`}
                    key={word}
                    type="button"
                    onClick={() => setPopped(word + row.name)}
                  >
                    “{word}”
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
