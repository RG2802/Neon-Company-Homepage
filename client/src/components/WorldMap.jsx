import { DOTS, CITIES, MAP_W, MAP_H } from '../worldMap.js';
import { arcPath } from '../route.js';

// Decorative shipping lanes between major hubs. They are artwork, not data.
const LANES = [
  ['Mumbai', 'Rotterdam', 0.16],
  ['Shanghai', 'Singapore', 0.2],
  ['Singapore', 'Sydney', 0.14],
  ['Santos', 'Lagos', 0.2],
  ['Dubai', 'Mombasa', 0.2],
  ['Hamburg', 'New York', 0.18],
].map(([a, b, lift]) => ({
  key: `${a}-${b}`,
  d: arcPath(CITIES.find((c) => c.name === a), CITIES.find((c) => c.name === b), lift),
}));

export default function WorldMap() {
  return (
    <svg className="worldmap" viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true" focusable="false">
      <path d={DOTS} className="worldmap__land" />
      {LANES.map((l, i) => (
        <path key={l.key} d={l.d} className="worldmap__lane" style={{ animationDelay: `${i * -3}s` }} />
      ))}
      {CITIES.map((c) => (
        <circle key={c.name} cx={c.x} cy={c.y} r="3.2" className="worldmap__hub" />
      ))}
    </svg>
  );
}
