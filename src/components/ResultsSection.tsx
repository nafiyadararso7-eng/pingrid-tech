import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "70%", label: "Reduce manual work" },
  { value: "100%", label: "Automate daily operations" },
  { value: "3×", label: "Increase order efficiency" },
  { value: "∞", label: "Digitalize your business" },
];

const ResultsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-28 md:py-36">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">Impact</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">Results</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: visible ? `${i * 150}ms` : "0ms" }}
            >
              <p className="text-5xl md:text-6xl font-black text-foreground mb-3">{s.value}</p>
              <p className="text-sm text-muted-foreground font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
