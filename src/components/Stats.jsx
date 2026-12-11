const STATS = [
  { value: "23+", label: "Years of Service", d: "M6 10h36v32H6zM6 20h36M16 5v9M32 5v9" },
  { value: "350+", label: "Projects Completed", d: "M24 6 42 15 24 24 6 15zM6 24l18 9 18-9M6 33l18 9 18-9" },
  { value: "400+", label: "Equipment Available", d: "M4 38h32v-8H4zM10 30V20h14l6 10M26 20l8-14 6 4-6 12M40 22l4 10" },
  { value: "24/7", label: "Customer Support", d: "M8 28v-6a16 16 0 0 1 32 0v6M8 28h5v10H8zM35 28h5v10h-5zM40 38c0 4-6 6-12 6" },
];

export default function Stats() {
  return (
    <div className="stats">
      <div className="stats__box">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <svg viewBox="0 0 48 48" aria-hidden="true"><path d={s.d} /></svg>
            <div><b>{s.value}</b><span>{s.label}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}
