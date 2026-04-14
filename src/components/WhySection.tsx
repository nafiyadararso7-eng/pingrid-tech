import { useEffect, useRef, useState } from "react";
import { Settings, Clock, Layers, Palette, Headphones } from "lucide-react";

const points = [
  { icon: Settings, title: "Fully Custom-Built Systems", desc: "Tailored to your business — no templates, no shortcuts." },
  { icon: Clock, title: "Automation That Saves Time & Cost", desc: "Eliminate repetitive tasks and reduce operational overhead." },
  { icon: Layers, title: "Scalable Architecture", desc: "Built to grow with your business from day one." },
  { icon: Palette, title: "Clean, Modern UI/UX Design", desc: "Premium interfaces that your team will love to use." },
  { icon: Headphones, title: "Fast Delivery & Reliable Support", desc: "We ship fast and stand behind every system we build." },
];

const WhySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why" className="py-28 md:py-36">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">Advantage</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">Why PineGrid?</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {points.map((p, i) => (
            <div
              key={p.title}
              className={`bg-card/70 backdrop-blur-sm rounded-2xl p-7 border border-border transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                boxShadow: "var(--subtle-shadow)",
                transitionDelay: visible ? `${i * 100}ms` : "0ms",
              }}
            >
              <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center mb-5">
                <p.icon size={20} className="text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
