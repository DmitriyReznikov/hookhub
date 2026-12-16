// Pure CSS rain. Drops come from a seeded generator, not Math.random(), so the
// output is identical on every render and the page stays prerenderable.
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(1337);
const r = (min: number, max: number) => +(min + rand() * (max - min)).toFixed(2);

const drops = Array.from({ length: 90 }, (_, i) => {
  const depth = rand(); // 0 = far, 1 = near
  return {
    id: i,
    left: r(0, 100),
    delay: r(-6, 0),
    duration: +(1.6 - depth * 1.0).toFixed(2),
    height: Math.round(40 + depth * 70),
    opacity: +(0.15 + depth * 0.45).toFixed(2),
  };
});

export default function Rain() {
  return (
    <div aria-hidden="true" className="rain pointer-events-none absolute inset-0 overflow-hidden">
      <div className="rain-flash absolute inset-0" />
      {drops.map((d) => (
        <span
          key={d.id}
          className="rain-drop"
          style={{
            left: `${d.left}%`,
            height: `${d.height}px`,
            opacity: d.opacity,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
