import { useState, useRef, useEffect }          from 'react'
import gsap                                      from 'gsap'
import { ORBIT_ITEMS, CATEGORY_LABELS, type PortfolioItem } from '../../data/portfolioData'
import { getPointFromAngle, getRotationToAngle } from '../../utils/orbitMath'
import OrbitPoint                                from './OrbitPoint'
import CategoryLabel                             from './CategoryLabel'
import AnimatedSphere                            from './AnimatedSphere'
import PointLabel from './PointLabel'

const ORBIT_RADIUS  = 160
const SPHERE_RADIUS = 110


interface Props {
  onItemOpen: (item: PortfolioItem) => void
}




export default function OrbitalMenu( { onItemOpen }: Props ) {
  const [selectedIndex, setSelectedIndex]   = useState<number | null>(null)
  const [rotationOffset, setRotationOffset] = useState<number>(0)
  const [labelsVisible, setLabelsVisible] = useState(false)

  const offsetRef = useRef({ value: 0 })
  const pointRefs = useRef<(HTMLDivElement | null)[]>([])
  const sphereRef = useRef<SVGSVGElement>(null)
  const labelRefs = useRef<(HTMLDivElement | null)[]>([])

  function handlePointClick(index: number) {
  if (selectedIndex === index) {
    onItemOpen(ORBIT_ITEMS[index])
    return
  }
  setSelectedIndex(index)

  // Hide all labels immediately when rotation starts
  setLabelsVisible(false)

  const targetAngle  = ORBIT_ITEMS[index].angle
  const targetOffset = getRotationToAngle(targetAngle)

  gsap.killTweensOf(offsetRef.current)

  gsap.to(offsetRef.current, {
    value:    targetOffset,
    duration: 1,
    ease:     'power3.inOut',
    onUpdate: () => {
    pointRefs.current.forEach((el, i) => {
    if (!el) return
    const { x, y } = getPointFromAngle(
      ORBIT_ITEMS[i].angle,
      ORBIT_RADIUS,
      SPHERE_RADIUS,
      SPHERE_RADIUS,
      offsetRef.current.value
    )
    gsap.set(el, { x: x - SPHERE_RADIUS, y: y - SPHERE_RADIUS })

    // Keep label locked to its point during rotation
    const labelEl = labelRefs.current[i]
    if (labelEl) {
      gsap.set(labelEl, { x: x - SPHERE_RADIUS, y: y - SPHERE_RADIUS })
    }
    })
  setRotationOffset(offsetRef.current.value)
  },
    // Show all labels once rotation finishes
    onComplete: () => setLabelsVisible(true),
  })
  }

  // Set initial positions on mount
  useEffect(() => {
  pointRefs.current.forEach((el, i) => {
    if (!el) return
    const { x, y } = getPointFromAngle(
      ORBIT_ITEMS[i].angle,
      ORBIT_RADIUS,
      SPHERE_RADIUS,
      SPHERE_RADIUS,
      0
    )
    gsap.set(el, { x: x - SPHERE_RADIUS, y: y - SPHERE_RADIUS })

    // Set label initial position to match point
    const labelEl = labelRefs.current[i]
    if (labelEl) {
      gsap.set(labelEl, { x: x - SPHERE_RADIUS, y: y - SPHERE_RADIUS })
    }
  })
  }, [])

  return (
    <div style={{
      position: 'relative',
      width:    SPHERE_RADIUS * 2,
      height:   SPHERE_RADIUS * 2,
    }}>

      <AnimatedSphere forwardRef={sphereRef} />

      {/* Category labels */}
      {CATEGORY_LABELS.map(cat => {
        const { x, y } = getPointFromAngle(
          cat.angle,
          ORBIT_RADIUS + 28,   // slightly outside the orbit ring
          SPHERE_RADIUS,
          SPHERE_RADIUS,
          rotationOffset
        )
        return (
          <CategoryLabel
            key={cat.id}
            label={cat.label}
            x={x}
            y={y}
          />
        )
      })}

      {/* Orbit points */}
      {ORBIT_ITEMS.map((item, index) => {
        const { x, y } = getPointFromAngle(
          item.angle,
          ORBIT_RADIUS,
          SPHERE_RADIUS,
          SPHERE_RADIUS,
          rotationOffset
        )
        return (
          <div key={item.id}>
            <OrbitPoint
            x={x}
            y={y}
            isSelected={selectedIndex === index}
            onClick={() => handlePointClick(index)}
            forwardRef={el => { pointRefs.current[index] = el }}
            />
            <PointLabel
              label={item.label}
              x={x}
              y={y}
              visible={labelsVisible && item.category === ORBIT_ITEMS[selectedIndex ?? -1]?.category}
              forwardRef={el => { labelRefs.current[index] = el }}
            />
        </div>
        )
      })}

    </div>
  )
}