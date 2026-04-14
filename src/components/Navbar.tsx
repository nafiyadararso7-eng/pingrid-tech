import { useState } from "react";
import { Menu, X, Send } from "lucide-react";
import logo from "@/assets/pinegrid-logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl">
      <div className="bg-background/40 backdrop-blur-2xl border border-border/50 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between h-14 px-6">
          <a href="#" className="flex items-center">
            <img
              src={logo}
              alt="PineGrid"
              className="h-8 w-auto"
              style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.15))" }}
            />
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://t.me/pinegrid"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold bg-foreground text-background px-5 py-2 rounded-full hover:opacity-90 transition-all duration-200 hover:scale-105"
            >
              <Send size={14} />
              Tell Us What You Want
            </a>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-border/30 px-6 pb-5 pt-2 animate-fade-in">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://t.me/pinegrid"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold bg-foreground text-background px-5 py-2 rounded-full"
            >
              <Send size={14} />
              Tell Us What You Want
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
