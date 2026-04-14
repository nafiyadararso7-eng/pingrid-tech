import { Phone, Send } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-28 md:py-36">
    <div className="container mx-auto px-6 max-w-2xl text-center">
      <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">Contact</p>
      <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Get In Touch</h2>
      <p className="text-lg text-muted-foreground mb-12">
        Ready to build something powerful? Reach out and let's talk.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
        <a
          href="tel:+251969600702"
          className="inline-flex items-center gap-3 border border-border px-8 py-4 rounded-full text-base font-semibold text-foreground hover:bg-secondary transition-all duration-300 hover:scale-105"
        >
          <Phone size={18} />
          Call Now
        </a>
      </div>
    </div>
  </section>
);

export default ContactSection;
