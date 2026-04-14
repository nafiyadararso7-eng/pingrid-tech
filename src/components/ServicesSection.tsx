import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Cpu,
  Globe,
  Users,
  ClipboardList,
  MessageSquare,
} from "lucide-react";

const services = [
  { icon: LayoutDashboard, title: "Custom Business Management Systems", desc: "Enterprise-grade ERP solutions tailored to your exact operations." },
  { icon: Package, title: "Inventory & Stock Management", desc: "Real-time tracking, alerts, and analytics for your entire supply chain." },
  { icon: ShoppingCart, title: "Automated Order & Sales Systems", desc: "Streamline your sales pipeline from order to fulfillment." },
  { icon: Cpu, title: "AI-Powered Workflow Automation", desc: "Intelligent automation that eliminates repetitive tasks instantly." },
  { icon: Globe, title: "Premium Landing Pages & Websites", desc: "High-converting, beautifully crafted digital experiences." },
  { icon: Users, title: "Client & Customer Management", desc: "CRM systems that deepen relationships and drive retention." },
  { icon: ClipboardList, title: "Sales Recording & Management System", desc: "Seamless and secure sales recording systems." },
  { icon: MessageSquare, title: "Telegram & Email Automation", desc: "Automated messaging systems that keep clients engaged." },
];

const categories = [
  {
    label: "Business Systems",
    items: ["ERP Systems", "Inventory + Stock Automation", "Order Management Systems"],
  },
  {
    label: "Growth Tools",
    items: ["Landing Pages (conversion-focused)", "Funnel Systems", "Payment Integration"],
  },
  {
    label: "Automation",
    items: ["Telegram bots", "Email automation", "AI workflows"],
  },
];

const ServicesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-28 md:py-36">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">Services</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">What We Can Build For Your Business</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group bg-card/80 backdrop-blur-sm rounded-2xl p-7 border border-border hover:border-foreground/10 transition-all duration-500 hover:scale-[1.03] hover:-translate-y-1 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                boxShadow: "var(--subtle-shadow)",
                transitionDelay: visible ? `${i * 80}ms` : "0ms",
              }}
            >
              <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <s.icon size={20} />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-[15px]">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Category groups */}
        <div className={`grid md:grid-cols-3 gap-8 max-w-4xl mx-auto transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {categories.map((cat) => (
            <div key={cat.label} className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border">
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {cat.label}
              </h4>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground">• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
