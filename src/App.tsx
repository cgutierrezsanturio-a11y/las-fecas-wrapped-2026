import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PALETTES, SLIDE_COUNT } from './data'
import { playPop, setSoundEnabled, unlockAudio } from './audio'
import { bindConfetti, resetConfetti } from './celebrate'
import { IntroSlide } from './slides/IntroSlide'
import { NumbersSlide } from './slides/NumbersSlide'
import { RankingSlide } from './slides/RankingSlide'
import { RecordDaySlide } from './slides/RecordDaySlide'
import { ScheduleSlide } from './slides/ScheduleSlide'
import { SilenceSlide } from './slides/SilenceSlide'
import { AwardsSlide } from './slides/AwardsSlide'
import { DictionarySlide } from './slides/DictionarySlide'
import { LaughsSlide } from './slides/LaughsSlide'
import { CelebrationSlide } from './slides/CelebrationSlide'
import { QuizSlide } from './slides/QuizSlide'
import { SummarySlide } from './slides/SummarySlide'

const QUIZ_INDEX = 10

export default function App() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [soundOn, setSoundOn] = useState(false)
  const [quizScore, setQuizScore] = useState<number | null>(null)
  const [quizKey, setQuizKey] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const touchX = useRef<number | null>(null)
  const touchY = useRef<number | null>(null)
  const lock = useRef(false)
  const swiped = useRef(false)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)

  const palette = PALETTES[index] ?? PALETTES[0]
  const confettiColors = useMemo(
    () => [palette.accent, palette.accent2, palette.shape2, '#ffffff'],
    [palette],
  )

  useEffect(() => {
    if (canvasRef.current) bindConfetti(canvasRef.current)
  }, [])

  useEffect(() => {
    setSoundEnabled(soundOn)
  }, [soundOn])

  const goTo = useCallback((next: number, dir: number) => {
    if (lock.current) return
    if (next < 0 || next >= SLIDE_COUNT) return
    lock.current = true
    resetConfetti()
    setDirection(dir)
    setIndex(next)
    playPop()
    window.setTimeout(() => {
      lock.current = false
    }, 280)
  }, [])

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const onButton = !!target?.closest?.('button, a, input')
      if (event.key === 'ArrowRight' || (event.key === ' ' && !onButton)) {
        event.preventDefault()
        next()
      }
      if (event.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  const start = () => {
    unlockAudio()
    next()
  }

  const restart = () => {
    setQuizScore(null)
    setQuizKey((value) => value + 1)
    goTo(0, -1)
  }

  const replayQuiz = () => {
    setQuizScore(null)
    setQuizKey((value) => value + 1)
    goTo(QUIZ_INDEX, -1)
  }

  const onStoryPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (swiped.current) return
    const start = pointerStart.current
    pointerStart.current = null
    if (start) {
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y)
      if (moved > 12) return
    }
    const target = event.target as HTMLElement
    if (target.closest('button, a, input')) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    if (x < rect.width * 0.32) prev()
    else if (x > rect.width * 0.68) next()
  }

  const slide = (() => {
    switch (index) {
      case 0:
        return <IntroSlide onStart={start} />
      case 1:
        return <NumbersSlide />
      case 2:
        return <RankingSlide />
      case 3:
        return <RecordDaySlide />
      case 4:
        return <ScheduleSlide />
      case 5:
        return <SilenceSlide />
      case 6:
        return <AwardsSlide />
      case 7:
        return <DictionarySlide />
      case 8:
        return <LaughsSlide />
      case 9:
        return <CelebrationSlide colors={confettiColors} />
      case 10:
        return (
          <QuizSlide
            key={quizKey}
            colors={confettiColors}
            onScore={setQuizScore}
          />
        )
      default:
        return (
          <SummarySlide
            quizScore={quizScore}
            onRestart={restart}
            onReplayQuiz={replayQuiz}
          />
        )
    }
  })()

  return (
    <div className="stage">
      <div
        className="stage-shape"
        style={{
          width: 180,
          height: 180,
          background: '#C8FF00',
          left: '6%',
          top: '8%',
        }}
      />
      <div
        className="stage-shape"
        style={{
          width: 140,
          height: 140,
          borderRadius: 999,
          background: '#FF2E88',
          right: '10%',
          bottom: '14%',
          animationDelay: '1.4s',
        }}
      />
      <div className="stage-copy">
        <h2>las fecas 🌹</h2>
        <p>Wrapped 2026 · abrilo en el celu y pasalo al grupo.</p>
      </div>

      <div
        className="story"
        style={{
          ['--bg' as string]: palette.bg,
          ['--fg' as string]: palette.fg,
          ['--accent' as string]: palette.accent,
          ['--accent-2' as string]: palette.accent2,
          ['--card' as string]: palette.card,
          ['--muted' as string]: palette.muted,
          ['--shape' as string]: palette.shape,
          ['--shape-2' as string]: palette.shape2,
          background: palette.bg,
          color: palette.fg,
        }}
        onPointerDown={(event) => {
          pointerStart.current = { x: event.clientX, y: event.clientY }
        }}
        onPointerUp={onStoryPointer}
        onTouchStart={(event) => {
          touchX.current = event.changedTouches[0]?.clientX ?? null
          touchY.current = event.changedTouches[0]?.clientY ?? null
        }}
        onTouchEnd={(event) => {
          const startX = touchX.current
          const startY = touchY.current
          const endX = event.changedTouches[0]?.clientX
          const endY = event.changedTouches[0]?.clientY
          touchX.current = null
          touchY.current = null
          if (startX == null || startY == null || endX == null || endY == null) return
          const dx = endX - startX
          const dy = endY - startY
          if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return
          swiped.current = true
          window.setTimeout(() => {
            swiped.current = false
          }, 350)
          if (dx < 0) next()
          else prev()
        }}
      >
        <div className="kinetic" aria-hidden="true">
          <div
            className="blob"
            style={{
              width: 160,
              height: 160,
              background: palette.shape,
              top: -40,
              right: -30,
              opacity: 0.35,
            }}
          />
          <div
            className="blob circle"
            style={{
              width: 90,
              height: 90,
              background: palette.shape2,
              bottom: 80,
              left: -24,
              opacity: 0.4,
              animationDelay: '0.8s',
            }}
          />
          <div
            className="blob spin"
            style={{
              width: 54,
              height: 54,
              background: palette.accent,
              top: '42%',
              right: 18,
              opacity: 0.28,
            }}
          />
        </div>
        <div className="grain" />
        <canvas ref={canvasRef} className="story-canvas" />

        <div className="chrome">
          <div className="progress" aria-hidden="true">
            {Array.from({ length: SLIDE_COUNT }, (_, i) => (
              <span
                key={i}
                className={i < index ? 'done' : i === index ? 'now' : ''}
              >
                <i />
              </span>
            ))}
          </div>
          <div className="topbar">
            <div className="brand-mini">las fecas 🌹 · 2026</div>
            <button
              className="icon-btn"
              type="button"
              aria-label={soundOn ? 'Silenciar' : 'Activar sonido'}
              onClick={() => {
                unlockAudio()
                setSoundOn((value) => !value)
              }}
            >
              {soundOn ? '🔊' : '🔇'}
            </button>
          </div>
        </div>

        <button
          className="side-arrow side-arrow-left"
          type="button"
          aria-label="Anterior"
          onClick={prev}
          disabled={index === 0}
        >
          ‹
        </button>
        <button
          className="side-arrow side-arrow-right"
          type="button"
          aria-label="Siguiente"
          onClick={index === 0 ? start : next}
          disabled={index === SLIDE_COUNT - 1}
        >
          ›
        </button>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            className="slide-layer"
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            {slide}
          </motion.div>
        </AnimatePresence>

        <div className="footer">
          <button
            className="nav-btn"
            type="button"
            onClick={prev}
            disabled={index === 0}
            style={{ opacity: index === 0 ? 0.35 : 1 }}
          >
            Anterior
          </button>
          <button
            className="nav-btn"
            type="button"
            onClick={index === 0 ? start : next}
            disabled={index === SLIDE_COUNT - 1}
            style={{ opacity: index === SLIDE_COUNT - 1 ? 0.35 : 1 }}
          >
            {index === 0 ? 'Empezar' : 'Siguiente'}
          </button>
        </div>
      </div>
    </div>
  )
}
