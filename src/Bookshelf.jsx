import { useState } from 'react'
const makeDefaultBooks = (prefix) =>
  Array.from({ length: 6 }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    title: 'Place Book',
    price: '$0.00',
    cover: null,
  }))

const shelfFrame = (compact) => ({
  width: '100%',
  maxWidth: compact ? '740px' : '1080px',
  backgroundColor: 'rgba(12, 13, 16, 0.86)',
  border: '1px solid rgba(255, 255, 255, 0.14)',
  borderRadius: '20px',
  padding: compact ? '18px 16px 16px' : '26px 24px 22px',
  boxSizing: 'border-box',
  pointerEvents: 'auto',
})

const headerBar = (compact) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: compact ? '14px' : '20px',
  paddingLeft: compact ? '48px' : '54px',
  paddingRight: compact ? '48px' : '54px',
})

const shelfHeading = (accentColor, compact) => ({
  color: accentColor,
  fontSize: compact ? '1.35rem' : '1.75rem',
  fontWeight: '700',
  fontFamily: "'Cinzel', serif",
  margin: 0,
})

const shelfRow = () => ({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
})

const arrowBtn = (disabled, hovered, compact) => ({
  width: compact ? '36px' : '42px',
  height: compact ? '36px' : '42px',
  flexShrink: 0,
  borderRadius: '50%',
  backgroundColor: disabled ? '#14151a' : hovered ? '#ffffff' : '#1b1d23',
  color: disabled ? '#525661' : hovered ? '#000000' : '#ffffff',
  border: '1px solid rgba(255, 255, 255, 0.24)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: disabled ? 'default' : 'pointer',
  transition: 'background-color 0.2s ease, color 0.2s ease',
  fontSize: compact ? '1.1rem' : '1.25rem',
  padding: 0,
})

const slotsViewport = () => ({
  flex: 1,
  overflow: 'hidden',
})

const slotsTrack = (index, visibleCount) => ({
  display: 'flex',
  transform: `translateX(-${index * (100 / visibleCount)}%)`,
  transition: 'transform 0.35s ease',
})

const slotCell = (visibleCount, compact) => ({
  flex: `0 0 ${100 / visibleCount}%`,
  boxSizing: 'border-box',
  padding: compact ? '0 6px' : '0 8px',
})

const greyBox = (compact) => ({
  backgroundColor: '#23262d',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  borderRadius: '14px',
  padding: compact ? '9px' : '12px',
  display: 'flex',
  flexDirection: 'column',
  gap: compact ? '7px' : '10px',
  boxSizing: 'border-box',
})

const thumbBox = (compact) => ({
  width: '100%',
  aspectRatio: compact ? '4 / 4.6' : '3 / 4',
  backgroundColor: '#30343e',
  border: '1px dashed rgba(255, 255, 255, 0.25)',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
})

const thumbImg = () => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
})

const placeholderLabel = (compact) => ({
  color: '#b4bac6',
  fontSize: compact ? '0.8rem' : '0.95rem',
  fontFamily: "'Cinzel', serif",
  letterSpacing: '0.04em',
  textAlign: 'center',
  padding: '6px',
})

const cardFooter = () => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 2px',
})

const bookTitle = (compact) => ({
  color: '#f3f4f6',
  fontSize: compact ? '0.82rem' : '0.95rem',
  fontWeight: '600',
  fontFamily: "'Cinzel', serif",
  margin: 0,
})

const bookPrice = (accentColor, compact) => ({
  color: accentColor,
  fontSize: compact ? '0.78rem' : '0.9rem',
  fontWeight: '600',
})

const shelfLine = (compact) => ({
  height: '2px',
  width: '100%',
  marginTop: compact ? '14px' : '22px',
  background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.24), transparent)',
})

export default function Bookshelf({
  title = 'Bookshelf',
  accentColor = '#E2C882',
  books,
  visibleCount = 4,
  compact = false,
}) {
  const [index, setIndex] = useState(0)
  const [hoverArrow, setHoverArrow] = useState(null)

  const items = books ?? makeDefaultBooks(title.toLowerCase().replace(/\s+/g, '-'))
  const maxIndex = Math.max(0, items.length - visibleCount)

  return (
    <div style={shelfFrame(compact)}>
      <div style={headerBar(compact)}>
        <h2 style={shelfHeading(accentColor, compact)}>{title}</h2>
      </div>

      <div style={shelfRow()}>
        <button
          aria-label={`Previous ${title}`}
          style={arrowBtn(index === 0, hoverArrow === 'left', compact)}
          disabled={index === 0}
          onMouseEnter={() => setHoverArrow('left')}
          onMouseLeave={() => setHoverArrow(null)}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          &#8249;
        </button>

        <div style={slotsViewport()}>
          <div style={slotsTrack(index, visibleCount)}>
            {items.map((book) => (
              <div key={book.id} style={slotCell(visibleCount, compact)}>
                <div style={greyBox(compact)}>
                  <div style={thumbBox(compact)}>
                    {book.cover ? (
                      <img src={book.cover} alt={book.title} style={thumbImg()} />
                    ) : (
                      <span style={placeholderLabel(compact)}>Place Book</span>
                    )}
                  </div>
                  <div style={cardFooter()}>
                    <p style={bookTitle(compact)}>{book.title}</p>
                    <span style={bookPrice(accentColor, compact)}>{book.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          aria-label={`Next ${title}`}
          style={arrowBtn(index >= maxIndex, hoverArrow === 'right', compact)}
          disabled={index >= maxIndex}
          onMouseEnter={() => setHoverArrow('right')}
          onMouseLeave={() => setHoverArrow(null)}
          onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
        >
          &#8250;
        </button>
      </div>

      <div style={shelfLine(compact)} />
    </div>
  )
}
