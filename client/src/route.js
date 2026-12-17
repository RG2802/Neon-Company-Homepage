/** Curved path between two map points, used for the decorative shipping lanes in the hero. */
export function arcPath(a, b, lift = 0.14) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  // Perpendicular to the line, pointing up the screen.
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0) { nx = -nx; ny = -ny; }
  const cx = (a.x + b.x) / 2 + nx * len * lift;
  const cy = (a.y + b.y) / 2 + ny * len * lift;
  return `M${a.x} ${a.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}
