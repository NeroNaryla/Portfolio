import { useEffect, useRef } from 'react'
import gsap from 'gsap'

//Script handles the main rotation and glowing sphere on the right side of the "about" section
const RADIUS    = 110
const GLOW_SIZE = RADIUS * 8

interface Props {
  forwardRef: React.RefObject<SVGSVGElement | null>
}

export default function AnimatedSphere({ forwardRef }: Props) {
  const meridian1Ref = useRef<SVGPathElement>(null)
  const meridian2Ref = useRef<SVGPathElement>(null)
  const equatorRef   = useRef<SVGEllipseElement>(null)
  const glowRef      = useRef<HTMLDivElement>(null)
  const sphereRef    = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (forwardRef && sphereRef.current) {
      (forwardRef as React.MutableRefObject<SVGSVGElement>).current = sphereRef.current
    }
  }, [forwardRef])

  useEffect(() => {
    const cx = RADIUS
    const cy = RADIUS
    const r  = RADIUS - 3

    const m1Right = `M ${cx} ${cy - r} Q ${cx + r * 0.8} ${cy} ${cx} ${cy + r}`
    const m1Left  = `M ${cx} ${cy - r} Q ${cx - r * 0.8} ${cy} ${cx} ${cy + r}`

    gsap.fromTo(
      meridian1Ref.current,
      { attr: { d: m1Left } },
      {
        attr:     { d: m1Right },
        duration: 3.2,
        ease:     'sine.inOut',
        yoyo:     true,
        repeat:   -1,
      }
    )

    const m2Right = `M ${cx} ${cy - r} Q ${cx + r * 0.5} ${cy} ${cx} ${cy + r}`
    const m2Left  = `M ${cx} ${cy - r} Q ${cx - r * 0.5} ${cy} ${cx} ${cy + r}`

    gsap.fromTo(
      meridian2Ref.current,
      { attr: { d: m2Right } },
      {
        attr:     { d: m2Left },
        duration: 3.2,
        ease:     'sine.inOut',
        yoyo:     true,
        repeat:   -1,
        delay:    1.6,
      }
    )

    gsap.to(equatorRef.current, {
      attr:     { ry: (RADIUS - 3) * 0.08 },
      duration: 3.2,
      ease:     'sine.inOut',
      yoyo:     true,
      repeat:   -1,
    })

    gsap.to(glowRef.current, {
      opacity:  0.6,
      scale:    1.08,
      duration: 2.5,
      ease:     'sine.inOut',
      yoyo:     true,
      repeat:   -1,
    })
  }, [])

  const cx = RADIUS
  const cy = RADIUS
  const r  = RADIUS - 3

  const m1Init = `M ${cx} ${cy - r} Q ${cx - r * 0.8} ${cy} ${cx} ${cy + r}`
  const m2Init = `M ${cx} ${cy - r} Q ${cx + r * 0.5} ${cy} ${cx} ${cy + r}`

  return (
    <div style={{ position: 'relative', width: RADIUS * 2, height: RADIUS * 2 }}>

      <div
        ref={glowRef}
        style={{
          position:      'absolute',
          width:         GLOW_SIZE,
          height:        GLOW_SIZE,
          borderRadius:  '50%',
          top:           '50%',
          left:          '50%',
          transform:     'translate(-50%, -50%)',
          background:    'radial-gradient(circle, rgba(74,222,128,0.18) 0%, rgba(74,222,128,0.06) 45%, transparent 70%)',
          pointerEvents: 'none',
          opacity:       0.8,
        }}
      />

      <svg
        ref={sphereRef}
        width={RADIUS * 2}
        height={RADIUS * 2}
        style={{ overflow: 'visible', position: 'relative', zIndex: 1 }}
      >
        <defs>
          <radialGradient id="sphereGrad" cx="38%" cy="35%" r="60%">
            <stop offset="0%"   stopColor="rgba(200,220,200,0.22)" />
            <stop offset="60%"  stopColor="rgba(160,180,160,0.10)" />
            <stop offset="100%" stopColor="rgba(60,80,60,0.18)"    />
          </radialGradient>

          <radialGradient id="specular" cx="32%" cy="28%" r="30%">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)"    />
          </radialGradient>

          <clipPath id="sphereClip">
            <circle cx={cx} cy={cy} r={r} />
          </clipPath>
        </defs>

        <circle
          cx={cx} cy={cy} r={r}
          fill="url(#sphereGrad)"
        />

        <g clipPath="url(#sphereClip)">
          <path
            ref={meridian1Ref}
            d={m1Init}
            fill="none"
            stroke="#4ade80"
            strokeWidth="1.4"
            opacity="0.9"
          />
          <path
            ref={meridian2Ref}
            d={m2Init}
            fill="none"
            stroke="#4ade80"
            strokeWidth="1"
            opacity="0.55"
          />
          <ellipse
            ref={equatorRef}
            cx={cx} cy={cy}
            rx={r}
            ry={r * 0.15}
            fill="none"
            stroke="#4ade80"
            strokeWidth="1"
            opacity="0.5"
          />
        </g>

        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke="#4ade80"
          strokeWidth="1.5"
          opacity="0.95"
        />

        <circle
          cx={cx} cy={cy} r={r}
          fill="url(#specular)"
        />
      </svg>

    </div>
  )
}