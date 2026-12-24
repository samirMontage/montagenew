import { motion } from 'framer-motion'
import { hero, site } from '../content.js'
import ChessPiece from './ChessPiece.jsx'
import Parallax from './Parallax.jsx'
import { TelegramIcon } from './Logo.jsx'
import useMedia from '../hooks/useMedia.js'

const fade = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

const CHIP_POS = [
  { top: '9%', left: '-7%', depth: 34, dur: 6.5, rot: -4 },
  { top: '43%', right: '-9%', depth: 46, dur: 7.5, rot: 3, delay: 1.2 },
  { bottom: '10%', left: '1%', depth: 28, dur: 6, rot: 2, delay: 0.6 },
]

export default function Hero() {
  const desktop = useMedia('(min-width: 1024px)')

  return (
    <section
      id="top"
      className="section hero-section relative overflow-hidden pt-36 pb-12 lg:pt-44 lg:pb-20"
    >
      {!desktop && (
        <ChessPiece
          piece="queen-soft"
          height={360}
          className="right-[-20%] top-[5%]"
          depth={8}
          scroll={30}
          opacity={0.22}
          shadow={false}
          priority
        />
      )}

      <div className="wrap">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-6">
          <div className="relative z-10">
            <motion.span
              className={\`label \${site.available ? 'live' : ''}\`}
              {...fade(0)}
            >
              {hero.badge}
            </motion.span>

            <motion.h1 className="display hero-title mt-6" {...fade(0.08)}>
              <span>{hero.title}</span>
              <br />
              <em>{hero.titleAccent}</em>
            </motion.h1>

            <motion.p className="lead mt-7 max-w-[560px]" {...fade(0.16)}>
              {hero.subtitle}
            </motion.p>

            <motion.div className="hero-actions mt-9 flex flex-wrap gap-3" {...fade(0.24)}>
              <a href={hero.primary.href} className="btn btn-dark btn-lg">
                {hero.primary.label}
                <span aria-hidden>↓</span>
              </a>
              <a
                href={hero.secondary.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn-glass btn-lg"
              >
                <TelegramIcon className="w-4 h-4 text-accent" />
                {hero.secondary.label}
              </a>
            </motion.div>

            <motion.ul
              className="mt-12 flex flex-wrap gap-x-10 gap-y-6"
              {...fade(0.32)}
            >
              {hero.stats.map((s) => (
                <li key={s.label} className="stat">
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </li>
              ))}
            </motion.ul>

            {!desktop && (
              <motion.div className="hero-mobile-card mt-10" {...fade(0.38)}>
                <img
                  src={site.avatar}
                  alt="Самир — видеокреатор"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="hero-mobile-card-copy">
                  <span className="label">video creator</span>
                  <strong>stories in motion</strong>
                </div>
              </motion.div>
            )}
          </div>

          {desktop && (
            <motion.div
              className="hero-visual relative h-[620px] lg:-mr-4"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-glow" />
              <div className="hero-frame glass">
                <div className="hero-frame-top">
                  <span className="hero-frame-index">01 / 04</span>
                  <span className="hero-frame-label">video creator</span>
                </div>

                <div className="hero-portrait-shell">
                  <img
                    src={site.avatar}
                    alt="Самир — видеокреатор"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="hero-portrait-shade" />
                  <span className="hero-portrait-name">SAMIR</span>
                </div>

                <div className="hero-frame-bottom">
                  <span>reels · podcasts · sound</span>
                  <span className="hero-frame-dot" aria-hidden />
                </div>
              </div>

              <ChessPiece
                piece="queen"
                height={360}
                className="right-[-4%] bottom-[3%]"
                style={{ opacity: 0.28 }}
                depth={18}
                scroll={48}
                duration={8}
                shadow={false}
                priority
              />

              {hero.chips.map((c, i) => {
                const p = CHIP_POS[i] || CHIP_POS[0]
                const { depth, dur, rot, delay = 0, ...pos } = p
                return (
                  <Parallax
                    key={c.text}
                    depth={depth}
                    scroll={20 + i * 12}
                    className="hero-chip glass"
                    style={{ ...pos, zIndex: 4 }}
                  >
                    <div
                      className="float-chip"
                      style={{
                        '--dur': \`\${dur}s\`,
                        '--delay': \`\${delay}s\`,
                        '--rot': \`\${rot}deg\`,
                      }}
                    >
                      <b>{c.text}</b>
                      <span>{c.sub}</span>
                    </div>
                  </Parallax>
                )
              })}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
