import { useState, useEffect } from "react";
import { Send, Phone } from "lucide-react";

const phrases = [
  "We Build Systems That Scale Your Business Faster Than Ever",
  "We Automate Workflows That Save You Time & Money",
  "We Engineer Premium Digital Experiences",
];

const TypingHeadline = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const current = phrases[phraseIndex];

  useEffect(() => {
    const speed = isDeleting ? 30 : 60;
    const pause = !isDeleting && charIndex === current.length ? 2000 : isDeleting && charIndex === 0 ? 400 : speed;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, pause);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, current]);

  return (
    <span>
      {current.slice(0, charIndex)}
      <span className="inline-block w-[3px] h-[1em] bg-foreground ml-1 animate-pulse align-baseline" />
    </span>
  );
};

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
    <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
      <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-6 animate-fade-up">
        Software Systems That Scale
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.08] tracking-tight text-foreground mb-6 animate-fade-up min-h-[3.5em] sm:min-h-[2.5em]" style={{ animationDelay: "0.1s" }}>
        <TypingHeadline />
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
        Custom business systems, automation, and premium digital experiences engineered to help you grow safely, faster, and smarter.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <a
          href="https://t.me/pinegrid"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-semibold hover:opacity-90 transition-all hover:scale-105 duration-300"
          style={{ boxShadow: "var(--button-shadow)" }}
        >
          <Send size={18} />
          Message on Telegram
        </a>
        <a
          href="tel:+251969600702"
          className="inline-flex items-center gap-2 border border-border px-8 py-4 rounded-full text-base font-semibold text-foreground hover:bg-secondary transition-all hover:scale-105 duration-300"
        >
          <Phone size={18} />
          Call Now
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
