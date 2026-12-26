import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'

// No titles, captions, counts or controls on screen: the sentences are the only text.
// (Press R to replay the growth.)
export default function App() {
  const [data, setData] = useState(null)
  const [playId, setPlayId] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    loadFonts().then((stacks) => {
      const atlas = buildAtlas(languages, stacks)
      const small = Math.min(window.innerWidth, window.innerHeight) < 700
      const t0 = performance.now()
      const flower = buildFlower(atlas.entries, { density: small ? 0.6 : 1 })
      console.info(`[flower] ${flower.count} sentences · ${flower.languages} languages · ${(performance.now() - t0) | 0} ms`)
      setData({ atlas, flower })
    })
    const onKey = (e) => (e.key === 'r' || e.key === 'R') && setPlayId((n) => n + 1)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!started) {
    return (
      <main className="dedication-screen">
        <div className="night-sky" aria-hidden="true">
          <div className="moon" />
          {[
            [7, 14, 2, 0], [17, 32, 3, 1.1], [27, 12, 2, 2.4], [37, 25, 2, 0.7],
            [46, 9, 3, 1.8], [56, 19, 2, 2.8], [65, 8, 2, 0.4], [75, 24, 3, 1.5],
            [86, 13, 2, 2.1], [94, 35, 2, 0.9], [11, 54, 2, 2.3], [22, 71, 3, 0.3],
            [34, 48, 2, 1.6], [43, 82, 2, 2.7], [60, 71, 2, 0.8], [70, 52, 3, 1.9],
            [82, 79, 2, 0.5], [92, 62, 2, 2.5], [5, 88, 3, 1.3], [52, 92, 2, 0.2],
          ].map(([left, top, size, delay], index) => (
            <span
              className="star"
              key={index}
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
            />
          ))}
        </div>
        <section className="dedication-content">
          <p className="dedication-eyebrow">A little something, made with love</p>
          <h1>
            This is for My girl,
            <span>Agnes Angelin</span>
          </h1>
          <p className="dedication-note">A flower made from words, just for you.</p>
          <button className="start-button" type="button" onClick={() => setStarted(true)} disabled={!data}>
            {data ? 'Open your surprise' : 'Preparing your flower...'}
            <span aria-hidden="true">→</span>
          </button>
        </section>
        <small className="copyright-note">© 2026 Shirwin prince</small>
      </main>
    )
  }

  return data ? (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}
    >
      <Experience key={playId} atlas={data.atlas} flower={data.flower} playId={playId} />
    </Canvas>
  ) : null
}
