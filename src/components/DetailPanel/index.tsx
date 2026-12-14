import { useEffect, useRef, useState } from 'react'
import gsap                            from 'gsap'
import type { PortfolioItem }          from '../../data/portfolioData'

interface Props {
  item:    PortfolioItem | null
  visible: boolean
  onClose: () => void
}

const mono = 'monospace'

export default function DetailPanel({ item, visible, onClose }: Props) {
  const panelRef  = useRef<HTMLDivElement>(null)
  const detailRef = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState(0)

  // Reset to the first entry whenever a different dot opens
  useEffect(() => { setSelected(0) }, [item?.id])

  // Slide the whole panel in and out
  useEffect(() => {
    if (!panelRef.current) return
    if (visible) {
      gsap.fromTo(panelRef.current,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
    } else {
      gsap.to(panelRef.current, { x: -40, opacity: 0, duration: 0.35, ease: 'power2.in' })
    }
  }, [visible])

  // Fade the detail area each time a different entry is selected
  useEffect(() => {
    if (!detailRef.current) return
    gsap.fromTo(detailRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' })
  }, [selected, item?.id])

  // Escape closes the panel
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && visible) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, onClose])

  if (!item) return null

  const entry = item.entries[selected] ?? null
  const scroll = {
    overflowY: 'auto' as const,
    scrollbarWidth: 'thin' as const,
    scrollbarColor: 'rgba(255,255,255,0.15) transparent',
  }

  return (
    <div
      ref={panelRef}
      style={{
        flex: 1, maxWidth: 820, minWidth: 0, height: '100%',
        padding: '48px 32px 32px', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', opacity: 0,
        textAlign: 'left',
      }}
    >
      {/* Title block */}
      <h2 style={{ color: '#fff', fontSize: 24, fontWeight: 400, fontFamily: mono, margin: '0 0 6px' }}>
        {item.label}
      </h2>
      <span style={{
        color: 'rgba(74,222,128,0.8)', fontSize: 11, fontFamily: mono,
        letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12,
      }}>
        {item.category}
      </span>
      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, fontFamily: mono, lineHeight: 1.7, margin: '0 0 20px' }}>
        {item.summary}
      </p>

      {/* Two columns: entry list | selected entry */}
      <div style={{ display: 'flex', gap: 24, flex: 1, minHeight: 0 }}>

        {/* Left: list of entries */}
        <div style={{
          width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column',
          gap: 8, paddingRight: 8, ...scroll,
        }}>
          {item.entries.map((e, i) => {
            const active = i === selected
            return (
              <button
                key={i}
                onClick={() => setSelected(i)}
                style={{
                  textAlign: 'left', cursor: 'pointer', flexShrink: 0,
                  padding: '12px 14px', borderRadius: 4, fontFamily: mono,
                  background: active ? 'rgba(74,222,128,0.08)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${active ? 'rgba(74,222,128,0.45)' : 'rgba(255,255,255,0.1)'}`,
                  transition: 'background 0.2s, border-color 0.2s',
                }}
              >
                <div style={{ color: '#fff', fontSize: 12, letterSpacing: '0.04em' }}>{e.heading}</div>
                {e.subtitle && (
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, marginTop: 4 }}>
                    {e.subtitle}
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Right: selected entry */}
        <div style={{
          flex: 1, minWidth: 0, paddingLeft: 24,
          borderLeft: '1px solid rgba(255,255,255,0.08)', ...scroll,
        }}>
          {entry ? (
            <div ref={detailRef}>
              <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 400, fontFamily: mono, margin: '0 0 6px' }}>
                {entry.heading}
              </h3>
              {entry.subtitle && (
                <div style={{ color: 'rgba(74,222,128,0.8)', fontSize: 12, fontFamily: mono, marginBottom: 16 }}>
                  {entry.subtitle}
                </div>
              )}
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, fontFamily: mono, lineHeight: 1.8, margin: '0 0 16px' }}>
                {entry.body}
              </p>

              {entry.details && entry.details.length > 0 && (
                <ul style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, fontFamily: mono, lineHeight: 1.8, paddingLeft: 18, margin: '0 0 16px' }}>
                  {entry.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}

              {entry.images?.map((src, i) => (
                <img
                  key={i} src={src} alt={`${entry.heading} ${i + 1}`}
                  style={{
                    width: '100%', display: 'block', marginBottom: 12,
                    borderRadius: 4, border: '1px solid rgba(255,255,255,0.08)',
                  }}
                />
              ))}

              {entry.link && (
                <a
                  href={entry.link} target="_blank" rel="noreferrer"
                  style={{ color: 'rgba(74,222,128,0.9)', fontSize: 12, fontFamily: mono }}
                >
                  view link ↗
                </a>
              )}
            </div>
          ) : (
            <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12, fontFamily: mono }}>
              no entries yet
            </div>
          )}
        </div>
      </div>

      <button
        onClick={onClose}
        style={{
          marginTop: 16, alignSelf: 'flex-start', background: 'none',
          border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)',
          cursor: 'pointer', padding: '4px 10px', fontSize: 12, fontFamily: mono,
        }}
      >
        esc
      </button>
    </div>
  )
}