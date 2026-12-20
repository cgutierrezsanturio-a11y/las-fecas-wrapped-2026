import { motion } from 'framer-motion'

type IntroSlideProps = {
  onStart: () => void
}

export function IntroSlide({ onStart }: IntroSlideProps) {
  return (
    <div className="slide-frame" style={{ justifyContent: 'center' }}>
      <motion.p
        className="kicker"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        WhatsApp Wrapped
      </motion.p>
      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
      >
        las fecas 🌹
      </motion.h1>
      <motion.h2
        className="slide-title"
        style={{ marginTop: 8, color: 'var(--accent)' }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16 }}
      >
        WRAPPED 2026
      </motion.h2>
      <motion.p
        className="lede"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.28 }}
      >
        12 meses. 8 amigas. Cero filtros.
      </motion.p>
      <motion.div
        style={{ marginTop: 28 }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.38 }}
      >
        <button className="cta" type="button" onClick={onStart}>
          Empezar
        </button>
        <p className="hint">Tocá a la derecha o deslizá para seguir</p>
      </motion.div>
    </div>
  )
}
