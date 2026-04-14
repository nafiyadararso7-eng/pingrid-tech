import { useEffect, useRef, useState } from "react";
import { Truck, BarChart3, Coffee } from "lucide-react";

const projects = [
  {
    icon: Truck,
    title: "Milk Distribution System",
    features: ["Tracks orders in real-time", "Calculates delivery fees automatically", "Sends instant notifications", "Full customer management"],
    tag: "Logistics",
  },
  {
    icon: BarChart3,
    title: "Inventory + Sales System",
    features: ["Auto stock deduction on sale", "Revenue tracking dashboard", "Automated report generation", "Multi-branch support"],
    tag: "Retail",
  },
  {
    icon: Coffee,
    title: "Full Cafe Workspace",
    features: ["Complete sales tracking", "Integrated ERP system", "Business operations management", "Staff & shift management"],
    tag: "Hospitality",
  },
];

const PortfolioSection = () => {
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
    <section id="portfolio" className="py-28 md:py-36">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">Portfolio</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">What We Have Built</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`bg-card/70 backdrop-blur-sm rounded-2xl border border-border overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                boxShadow: "var(--card-shadow)",
                transitionDelay: visible ? `${i * 120}ms` : "0ms",
              }}
            >
              <div className="p-7">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center">
                    <p.icon size={20} className="text-foreground" />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-4">{p.title}</h3>
                <ul className="space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
