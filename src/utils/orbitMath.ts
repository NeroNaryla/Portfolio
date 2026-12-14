// Original even-spacing function — keep this
export function getPointOnCircle(
  index:          number,
  total:          number,
  radius:         number,
  centerX:        number,
  centerY:        number,
  rotationOffset: number = 0
) {
  const angle = ((index / total) * Math.PI * 2) - (Math.PI / 2) + rotationOffset
  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  }
}

// New function for manually assigned degree angles
export function getPointFromAngle(
  degrees:        number,
  radius:         number,
  centerX:        number,
  centerY:        number,
  rotationOffset: number = 0   // in radians
) {
  // Convert degrees to radians, then subtract 90° so 0° = top
  const radians = (degrees * Math.PI / 180) - (Math.PI / 2) + rotationOffset
  return {
    x: centerX + radius * Math.cos(radians),
    y: centerY + radius * Math.sin(radians),
  }
}

// Rotation to bring a specific degree angle to 9 o'clock (π)
export function getRotationToAngle(degrees: number): number {
  const targetRadians  = (degrees * Math.PI / 180) - (Math.PI / 2)
  const nineOClock     = Math.PI
  return nineOClock - targetRadians
}