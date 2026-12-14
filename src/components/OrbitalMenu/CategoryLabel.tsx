interface Props {
  label: string
  x:     number
  y:     number
}

export default function CategoryLabel({ label, x, y }: Props) {
  return (
    <div style={{
      position:      'absolute',
      left:          x,
      top:           y,
      transform:     'translate(-50%, -50%)',
      color:         'rgba(255, 255, 255, 0.45)',
      fontSize:      '12px',
      fontFamily:    'monospace',
      letterSpacing: '0.08em',
      whiteSpace:    'nowrap',
      pointerEvents: 'none',
      userSelect:    'none',
    }}>
      {label}
    </div>
  )
}