import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Heart, Users } from "lucide-react";

const logoUrl = "https://res.cloudinary.com/dbwfwuctp/image/upload/images_1_josnpl.jpg";

const quickLinks = ["About", "Squad", "Fixtures", "News", "Gallery", "Forum", "Contact"];
const socialLinks = [
  { name: "Facebook", emoji: "📘", href: "https://www.facebook.com/profile.php?id=100064738485023", detail: "23K+ likes" },
  { name: "Instagram", emoji: "📸", href: "https://www.instagram.com/fc.dynamo.kitui" },
  { name: "TikTok", emoji: "🎵", href: "https://www.tiktok.com/@fcdynamo015" },
];

const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground noise-overlay relative overflow-hidden">
    {/* Top accent line */}
    <div className="h-1 gradient-ember" />
    
    {/* Decorative glow */}
    <div className="absolute top-0 left-1/4 w-96 h-48 bg-primary/5 blur-3xl rounded-full" />
    <div className="absolute bottom-0 right-1/4 w-64 h-32 bg-primary/3 blur-2xl rounded-full" />
    
    <div className="container mx-auto px-4 py-20 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand — larger */}
        <div className="md:col-span-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <img src={logoUrl} alt="Dynamo Faithful" className="h-16 w-16 rounded-full object-contain border-2 border-primary/30 shadow-glow" />
              <div>
                <p className="font-accent text-3xl tracking-wider text-secondary-foreground">DYNAMO FAITHFUL</p>
                <p className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase flex items-center gap-1">
                  <Users className="w-3 h-3" /> Fan Community · Kitui County
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              The ultimate fan hub for FC Dynamo Kitui supporters. Built by fans, for fans. Follow every match, share your voice, and stand together as the 12th man. Twende Dynamo! 🔴⚫
            </p>
            <div className="red-line-wide" />
          </motion.div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2">
          <h4 className="font-display text-sm tracking-[0.15em] mb-6 text-primary">Explore</h4>
          <nav className="flex flex-col gap-3" aria-label="Footer navigation">
            {quickLinks.map((l) => (
              <Link
                key={l}
                to={`/${l.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1.5 transition-all duration-300 inline-flex items-center gap-1 group"
              >
                {l}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Fan Community */}
        <div className="md:col-span-3">
          <h4 className="font-display text-sm tracking-[0.15em] mb-6 text-primary">Fan Community</h4>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <p className="flex items-start gap-2"><span className="text-primary/50">🏟</span> We watch at Mkapa & Ithookwe</p>
            <p className="flex items-start gap-2"><span className="text-primary/50">📍</span> Based in Kitui County, Kenya</p>
            <p className="flex items-start gap-2"><span className="text-primary/50">🤝</span> Fan-run, fan-powered</p>
            <Link to="/forum" className="hover:text-primary transition-colors flex items-center gap-2">
              <span className="text-primary/50">💬</span> Join the Fan Forum
            </Link>
          </div>
        </div>

        {/* Social */}
        <div className="md:col-span-3">
          <h4 className="font-display text-sm tracking-[0.15em] mb-6 text-primary">Connect With Us</h4>
          <div className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
              >
                <span>{link.emoji}</span>
                {link.name}
                {link.detail && <span className="text-[10px] text-muted-foreground/40 group-hover:text-primary/50">({link.detail})</span>}
              </a>
            ))}
          </div>
          
          {/* Newsletter signup */}
          <div className="mt-8 glass-premium rounded-xl p-4">
            <p className="text-xs font-display tracking-wider text-secondary-foreground/60 mb-2">Fan Updates</p>
            <p className="text-[11px] text-muted-foreground mb-3">Get match alerts, fan polls, highlights & community news 🔴⚫</p>
            <form onSubmit={(e) => { e.preventDefault(); }} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-lg px-3 py-2 text-xs text-secondary-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-primary text-primary-foreground font-display text-[10px] tracking-wider rounded-lg hover:bg-accent transition-colors shrink-0"
              >
                JOIN
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    
    {/* Bottom bar */}
    <div className="border-t border-muted/15">
      <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground/50 flex items-center gap-1">
          © 2026 Dynamo Faithful — Fan Community. Not an official FC Dynamo website. Built with <Heart className="w-3 h-3 text-primary/50 inline" /> by fans.
        </p>
        <p className="text-xs text-muted-foreground/30 font-accent tracking-widest italic">
          "By Fans, For Fans" — The 12th Man 🔴⚫
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;