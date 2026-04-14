import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

const Footer = () => {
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
    <footer ref={ref} className="border-t border-border py-20">
      <div className={`container mx-auto px-6 text-center transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <h3 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
          Ready to build something powerful?
        </h3>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Let's create a system that scales your business.
        </p>
        <a
          href="https://t.me/pinegrid"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105"
          style={{ boxShadow: "var(--button-shadow)" }}
        >
          <Send size={18} />
          Message on Telegram
        </a>
        <p className="text-sm text-muted-foreground mt-12">
          © {new Date().getFullYear()} PineGrid. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
