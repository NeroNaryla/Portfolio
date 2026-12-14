import { useEffect, useRef } from 'react'
import gsap                  from 'gsap'

interface Props {
  label:      string
  x:          number
  y:          number
  visible:    boolean
  forwardRef: (el: HTMLDivElement | null) => void
}

export default function PointLabel({ label, x, y, visible, forwardRef }: Props) {
  const labelRef = useRef<HTMLDivElement>(null)

  // Merge the two refs — the parent needs the DOM node and so do we
  function setRefs(el: HTMLDivElement | null) {
    (labelRef as React.MutableRefObject<HTMLDivElement | null>).current = el
    forwardRef(el)
  }

  useEffect(() => {
    if (!labelRef.current) return
    if (visible) {
      gsap.fromTo(labelRef.current,
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }
      )
    } else {
      gsap.to(labelRef.current, {
        opacity:  0,
        duration: 0.15,
        ease:     'power2.in',
      })
    }
  }, [visible])

  return (
    <div
      ref={setRefs}
      style={{
        position:      'absolute',
        // Position set by GSAP, these are just starting values
        left:          x,
        top:           y,
        marginLeft:    '-90px',
        marginTop:      '0px',
        opacity:       0,
        pointerEvents: 'none',
        whiteSpace:    'nowrap',
        display:       'flex',
        alignItems:    'center',
        gap:           8,
      }}
    >
      <div style={{
        width:      20,
        height:     1,
        background: 'rgba(255, 255, 255, 0.15)',
        flexShrink: 0,
      }} />
      <span style={{
        color:         'rgba(255, 255, 255, 0.75)',
        fontSize:      '12px',
        fontFamily:    'monospace',
        letterSpacing: '0.06em',
      }}>
        {label}
      </span>
    </div>
  )
}