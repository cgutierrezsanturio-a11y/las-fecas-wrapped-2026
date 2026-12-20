import { useMemo, useRef, useState } from 'react'
import { FRIENDS, QUIZ, quizRank, type Friend } from '../data'
import { playChime, playNope, playPop } from '../audio'
import { burst } from '../celebrate'

type QuizSlideProps = {
  colors: string[]
  onScore: (score: number) => void
}

const TEASES = [
  'Mmm no. Esa joyita tiene otra dueña.',
  'Casi, pero el chat no compra.',
  'El grupo te está mirando.',
  'Nop. Hay que scrollear más.',
]

export function QuizSlide({ colors, onScore }: QuizSlideProps) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<Friend | null>(null)
  const [score, setScore] = useState(0)
  const scoreRef = useRef(0)
  const [done, setDone] = useState(false)
  const [showAll, setShowAll] = useState(false)

  const question = QUIZ[index]
  const tease = useMemo(() => TEASES[index % TEASES.length], [index])

  const choose = (name: Friend) => {
    if (picked || done) return
    setPicked(name)
    const correct = name === question.answer
    if (correct) {
      scoreRef.current += 1
      setScore(scoreRef.current)
      playChime()
      burst(colors)
    } else {
      playNope()
    }
  }

  const next = () => {
    playPop()
    if (index === QUIZ.length - 1) {
      const finalScore = scoreRef.current
      setDone(true)
      onScore(finalScore)
      burst(colors)
      return
    }
    setIndex((value) => value + 1)
    setPicked(null)
  }

  if (showAll) {
    return (
      <div className="slide-frame quiz-all-frame">
        <p className="kicker">Frases fuera de contexto</p>
        <h2 className="slide-title">Todas las frases, sin examen</h2>
        <div className="stack">
          {QUIZ.map((item) => (
            <div className="quote-card" key={item.quote}>
              <p>“{item.quote}”</p>
              <cite>— {item.answer}</cite>
            </div>
          ))}
        </div>
        <div className="actions">
          <button className="ghost-btn" type="button" onClick={() => setShowAll(false)}>
            Volver al juego
          </button>
        </div>
      </div>
    )
  }

  if (done) {
    return (
      <div className="slide-frame" style={{ justifyContent: 'center' }}>
        <p className="kicker">Resultado</p>
        <h2 className="slide-title">{quizRank(score)}</h2>
        <div className="big-num" style={{ marginTop: 12 }}>
          {score}/8
        </div>
        <p className="lede">
          {score === 8
            ? 'Leíste cada audio, cada sticker y cada LPM. Respeto.'
            : 'Si querés revancha, el grupo sigue ahí, esperando.'}
        </p>
        <div className="actions">
          <button
            className="cta"
            type="button"
            onClick={() => {
              setIndex(0)
              setPicked(null)
              scoreRef.current = 0
              setScore(0)
              setDone(false)
            }}
          >
            Jugar de nuevo
          </button>
          <button className="ghost-btn" type="button" onClick={() => setShowAll(true)}>
            Ver todas las frases
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="slide-frame quiz-frame">
      <div className="col-main quiz-left">
        <p className="kicker">
          Adiviná quién dijo esto · {index + 1}/8
        </p>
        <h2 className="quiz-quote">“{question.quote}”</h2>
      </div>
      <div className="col-side quiz-right">
      <div className="name-grid">
        {FRIENDS.map((name) => {
          let extra = ''
          if (picked) {
            if (name === question.answer) extra = 'correct'
            else if (name === picked) extra = 'wrong'
          }
          return (
            <button
              className={`name-btn ${extra}`}
              key={name}
              type="button"
              onClick={() => choose(name)}
            >
              {name}
            </button>
          )
        })}
      </div>
      {picked && (
        <div className="feedback">
          {picked === question.answer
            ? `SÍ. Era ${question.answer}.`
            : `${tease} Era ${question.answer}.`}
        </div>
      )}
      <div className="actions">
        {picked && (
          <button className="cta" type="button" onClick={next} style={{ animation: 'none' }}>
            {index === 7 ? 'Ver puntaje' : 'Siguiente frase'}
          </button>
        )}
        <button className="ghost-btn" type="button" onClick={() => setShowAll(true)}>
          Saltar / Ver todas las frases
        </button>
      </div>
      </div>
    </div>
  )
}
