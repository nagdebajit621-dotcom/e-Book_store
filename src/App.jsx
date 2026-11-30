import { useEffect, useRef, useState } from 'react'
import libraryDome_1 from './assets/library-dome-2.jpg'
import scify from './assets/scyfypic.jpg'
import citynight from './assets/citynight.jpg'
import OrbitalLines from './OrbitalLines'
import Navbar from './Navbar'
import Bookshelf from './Bookshelf'

const libraryDome = () => ({
  backgroundImage: `url(${libraryDome_1})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  width: '100vw',
  minHeight: '100vh',
  position: 'relative',
  transform: "translate(-15px, 0px)"
});

const blackCover1 = () => ({
  backgroundImage: 'linear-gradient(to right, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0))',
  minHeight: '100vh',
  width: "100%",
  position: "relative",
  zIndex: 1,
});

const blackCover2 = () => ({
  backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.95), rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))',
  minHeight: '100%',
  height: '100%',
  width: "100%",
  position: "relative",
  zIndex: 1,
})

const part2bg = () => ({
  backgroundImage: `url(${scify})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  width: '95vw',
  height: '980px',
  position: 'relative',
})

const downmask = () => ({
  background: 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0), rgba(0,0,0,0), rgba(0,0,0,0))',
  width: '100%',
  height: '100%',
  position: 'absolute',
  top: '0',
  left: '0',
  pointerEvents: 'none',
  zIndex: 2,
})

const part3bg = () => ({
  backgroundImage: `url(${citynight})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  width: '95vw',
  minHeight: '860px',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '84px 48px 56px',
  boxSizing: 'border-box',
})

const part3maskR = () => ({
  backgroundImage: 'linear-gradient(to left, rgba(0,0,0,1), rgba(0,0,0,0), rgba(0,0,0,0), rgba(0,0,0,0))',
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
  zIndex: 1,
})

const part3maskT = () => ({
  backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))',
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
  zIndex: 1,
})

const part3textBox = () => ({
  position: 'relative',
  alignSelf: 'flex-end',
  maxWidth: '580px',
  marginRight: '32px',
  marginBottom: '48px',
  zIndex: 2,
})

const heroRow = () => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  padding: '88px 80px 40px 96px',
  gap: '40px',
  flexWrap: 'wrap',
})

const heroTagsCol = () => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  marginTop: '36px',
  width: 'min(520px, 100%)',
})

const shelfSlotCenter = () => ({
  display: 'flex',
  justifyContent: 'center',
  width: '100%',
  padding: '0 48px 56px',
  boxSizing: 'border-box',
  position: 'relative',
  zIndex: 3,
})

const part2UpperShelf = () => ({
  position: 'absolute',
  top: '44px',
  left: '48px',
  width: 'min(740px, 56%)',
  zIndex: 4,
})

const part2UpperText = () => ({
  position: 'absolute',
  top: '76px',
  right: '56px',
  width: '380px',
  zIndex: 3,
  pointerEvents: 'none',
})

const part2LowerText = () => ({
  position: 'absolute',
  bottom: '110px',
  left: '64px',
  width: '380px',
  zIndex: 3,
  pointerEvents: 'none',
})

const part2LowerShelf = () => ({
  position: 'absolute',
  bottom: '44px',
  right: '48px',
  width: 'min(740px, 56%)',
  zIndex: 4,
})

const part3ShelfWrap = () => ({
  display: 'flex',
  justifyContent: 'center',
  width: '100%',
  position: 'relative',
  zIndex: 4,
})

const curvedTrackBox = () => ({
  position: 'absolute',
  top: 'calc(50% + 10px)',
  left: 0,
  width: '100%',
  height: '160px',
  transform: 'translateY(-62.5%)',
  overflow: 'hidden',
  pointerEvents: 'none',
  zIndex: 2,
})

function CurvedTrack() {
  const wrapRef = useRef(null)
  const [width, setWidth] = useState(480)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => setWidth(el.offsetWidth || 480)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const cx = Math.round(width / 2)
  const trackPath = `M 0 100 L ${cx - 64} 100 L ${cx - 27} 27 L ${cx - 18} 119 L ${cx - 9} 100 L ${cx + 14} 100 L ${cx + 29} 58 L ${cx + 47} 107 L ${cx + 55} 79 L ${cx + 65} 100 L ${width} 100`

  return (
    <div ref={wrapRef} style={curvedTrackBox()}>
      <style>{`
        @keyframes followTrack {
          0% { offset-distance: 0%; }
          100% { offset-distance: 100%; }
        }
        .moving-cart {
          animation: followTrack 3s ease-in-out infinite alternate;
        }
      `}</style>

      <div style={{ position: "relative", width: "100%", height: 160 }}>
        <svg width={width} height="160" style={{ display: "block", overflow: "visible" }}>
          <defs>
            <filter id="ecgGlow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="4" result="blurWide" />
              <feGaussianBlur stdDeviation="1.5" result="blurTight" />
              <feMerge>
                <feMergeNode in="blurWide" />
                <feMergeNode in="blurTight" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d={trackPath}
            fill="none"
            stroke="#2563eb"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
            filter="url(#ecgGlow)"
          />
          <path
            d={trackPath}
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#ecgGlow)"
          />
        </svg>

        <div
          className="moving-cart"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "24px",
            height: "3px",
            backgroundColor: "#ffffff",
            borderRadius: "2px",
            boxShadow: "0 0 8px 2px #3b82f6",
            offsetPath: `path("${trackPath}")`,
            offsetRotate: "auto",
          }}
        />
      </div>
    </div>
  );
}


export default function App() {
  return (
    <div className='bg-black'>
      <Navbar />
      {/*First part*/}
      <div style={libraryDome()}>
        <div style={blackCover1()}>
          <div style={blackCover2()}>
            <div style={heroRow()}>
              <div style={{ maxWidth: '520px' }}>
                <p className="text-[#FDF6E2] text-8xl font-extrabold" style={{ fontFamily: "'Cinzel', serif" }}>
                  Books to Illuminate the path
                </p>
              </div>
              <div style={heroTagsCol()}>
                <div className='bg-[#16110e]/75 h-[44px] flex items-center px-3'
                  style={{ animation: 'slideInRight 0.6s ease-out 0.2s both' }}>
                  <p className="text-[#E2C882] text-4xl font-extrabold" style={{ fontFamily: "'Cinzel', serif" }}>
                    - Finance
                  </p>
                </div>
                <div className='bg-[#16110e]/75 h-[44px] flex items-center px-3'
                  style={{ animation: 'slideInRight 0.6s ease-out 0.45s both' }}>
                  <p className="text-[#E2C882] text-4xl font-extrabold" style={{ fontFamily: "'Cinzel', serif" }}>
                    - Stories
                  </p>
                </div>
                <div className='bg-[#16110e]/75 h-[44px] flex items-center px-3'
                  style={{ animation: 'slideInRight 0.6s ease-out 0.7s both' }}>
                  <p className="text-[#E2C882] text-4xl font-extrabold" style={{ fontFamily: "'Cinzel', serif" }}>
                    - business
                  </p>
                </div>
              </div>
            </div>

            <div style={shelfSlotCenter()}>
              <Bookshelf title="Recent Uploaded Books" accentColor="#E2C882" visibleCount={4} />
            </div>
          </div>
        </div>
      </div>

      {/*second part */}
      <div style={part2bg()}>
        <OrbitalLines />
        <CurvedTrack />
        <div style={downmask()}>
          <div style={blackCover2()}>
            <div style={part2UpperText()}>
              <p className='text-[#95C5B5] text-6xl font-extrabold' style={{ fontFamily: "'Cinzel', serif" }}>
                Learn and Overcome your life hurdles
              </p>
            </div>

            <div style={part2LowerText()}>
              <p className='text-[#95C5B5] text-6xl font-extrabold' style={{ fontFamily: "'Cinzel', serif" }}>
                Book that inspires
              </p>
            </div>
          </div>
        </div>

        <div style={part2UpperShelf()}>
          <Bookshelf title="Life Best Books" accentColor="#95C5B5" visibleCount={3} compact />
        </div>
        <div style={part2LowerShelf()}>
          <Bookshelf title="Inspiring Books" accentColor="#95C5B5" visibleCount={3} compact />
        </div>
      </div>

      {/*third part */}
      <div style={part3bg()}>
        <div style={part3maskR()} />
        <div style={part3maskT()} />
        <div style={part3textBox()}>
          <p className='text-[#D95D24] text-7xl font-extrabold italic' style={{ fontFamily: "'Cinzel', serif" }}>
            Books that makes you think Again
          </p>
        </div>
        <div style={part3ShelfWrap()}>
          <Bookshelf title="Financial Books" accentColor="#D95D24" visibleCount={4} />
        </div>
      </div>
    </div>
  )
}