//visual + interactive node.
//renders the mini sphere and gives it behaviour
import { useState } from 'react'


interface Props {
  x:          number //position on screen
  y:          number
  isSelected: boolean
  onClick:    () => void
  forwardRef: (el: HTMLDivElement | null) => void
}

export default function OrbitPoint({ x, y, isSelected, onClick, forwardRef }: Props) {
  const [isHovered, setIsHovered] = useState(false)
  const size = isSelected ? 32 : isHovered ? 26 : 20

  const background = isSelected
    ? 'rgba(74, 222, 128, 0.9)'
    : isHovered
      ? 'rgba(255, 255, 255, 0.95)'
      : 'rgba(255, 255, 255, 0.75)'

  const glow = isSelected
  ? '0 0 14px 5px rgba(74, 222, 128, 0.6)'   // green glow
  : isHovered
    ? '0 0 12px 5px rgba(255, 255, 255, 0.5)' // bright white glow
    : '0 0 8px 2px rgba(255, 255, 255, 0.15)' // dim white glow

  

  return (
    <div
      ref = {forwardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{
        position:     'absolute',
        width:        size,
        height:       size,
        borderRadius: '50%',
        background,
        boxShadow:    glow,
        cursor:       'pointer',
        // This is key, positions the centre of the point
        // at the x,y coordinate rather than the top-left corner
        transform:    'translate(-50%, -50%)',
        left:         x,
        top:          y,
        // Smooth transition for all the visual properties
        // but NOT for left/top — GSAP handles position, not CSS
        transition:   'width 0.15s ease, height 0.15s ease, background 0.15s ease, box-shadow 0.15s ease',
      }}
    />
  )
}

