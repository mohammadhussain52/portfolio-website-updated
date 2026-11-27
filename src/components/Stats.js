import React, { useEffect, useRef, useState } from "react";
import { stats } from "../data";

const Stats = () => {
  const ref = useRef(null);
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / 1600, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setCounts(stats.map((s) => Math.round(s.end * eased)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <section className="stats container" ref={ref} data-reveal>
      {stats.map((s, idx) => (
        <div className="stat" key={s.label}>
          <span className="stat-num">
            {counts[idx]}
            {s.suffix}
          </span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
};

export default Stats;
