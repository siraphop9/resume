const CLOUDS = [
  { top: "9%", width: 170, seconds: 95, offset: 0.12, opacity: 0.75 },
  { top: "30%", width: 110, seconds: 130, offset: 0.45, opacity: 0.55 },
  { top: "3%", width: 230, seconds: 115, offset: 0.68, opacity: 0.6 },
  { top: "58%", width: 140, seconds: 150, offset: 0.9, opacity: 0.5 },
];

export default function Clouds() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-white">
      {CLOUDS.map((c) => (
        <div key={c.top} className="cloud alive absolute inset-x-0" style={{ top: c.top, opacity: c.opacity, animationDuration: `${c.seconds}s`, animationDelay: `${-c.seconds * c.offset}s`, ["--w" as string]: `${c.width}px`, ["--rest" as string]: `${c.offset * 100}%` }}>
          <svg viewBox="0 -12 200 102" width={c.width}><path fill="currentColor" d="M42 88a30 30 0 0 1-4-59.7A44 44 0 0 1 120 20a34 34 0 0 1 45 20 24.5 24.5 0 0 1-3 48z" /></svg>
        </div>
      ))}
    </div>
  );
}
