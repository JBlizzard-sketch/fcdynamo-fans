import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, MessageCircle, ChevronRight, Phone, ExternalLink } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <main>
      {/* Cinematic Hero */}
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans3_nllyeg.jpg" alt="Dynamo fans" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">GET IN TOUCH</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              Fans & <span className="text-gradient-ember">Contact</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg">Join the Dynamo family · <em className="text-primary-foreground/30">Jiunge na Dynamo!</em></p>
          </motion.div>
        </div>
      </section>

      {/* Fan Forum Teaser */}
      <section className="py-16 gradient-cinematic border-b border-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 stripe-pattern opacity-50" />
        <div className="container mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-5 shadow-glow">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-3">Fan Forum Coming Soon! 🔴⚫</h2>
            <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Interact with players, coaches, and fellow fans! Match predictions, polls, player Q&As, and live match chats.
            </p>
            <p className="text-primary/60 mt-2 italic text-sm">'Mashabiki wetu ndio nguvu yetu!'</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Form */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-8">
                <div className="red-line-wide" />
                <h2 className="font-display text-2xl text-foreground">Send Us a Message</h2>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-muted border border-border rounded-xl px-5 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all"
                    aria-label="Your name"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-muted border border-border rounded-xl px-5 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all"
                    aria-label="Email address"
                  />
                </div>
                <div className="relative">
                  <textarea
                    placeholder="Your Message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full bg-muted border border-border rounded-xl px-5 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 resize-none transition-all"
                    aria-label="Your message"
                  />
                </div>
                <button className="group inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-display tracking-wider text-sm hover:bg-accent transition-all rounded-lg shadow-card hover:shadow-glow">
                  <Send className="w-4 h-4" /> Send Message
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>

              {/* Newsletter */}
              <div className="mt-10 p-6 premium-card-glow">
                <h3 className="font-display text-lg text-foreground mb-3">📬 Newsletter</h3>
                <p className="text-sm text-muted-foreground mb-4">Stay updated with FC Dynamo news, fixtures, and events. <em className="text-muted-foreground/60">Pata habari mpya!</em></p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all"
                    aria-label="Newsletter email"
                  />
                  <button className="px-5 py-3 bg-primary text-primary-foreground font-display text-xs tracking-wider rounded-lg hover:bg-accent transition-all hover:shadow-glow">
                    Subscribe
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="flex items-center gap-3 mb-8">
                <div className="red-line-wide" />
                <h2 className="font-display text-2xl text-foreground">Find Us</h2>
              </div>

              <div className="space-y-4 mb-10">
                {[
                  { icon: MapPin, title: "Ithookwe Stadium / Mkapa Stadium", sub: "Kitui County, Kenya" },
                  { icon: Mail, title: "info@fcdynamo.co.ke", sub: "General inquiries", href: "mailto:info@fcdynamo.co.ke" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl border border-border/50 hover:border-primary/20 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      {item.href ? (
                        <a href={item.href} className="text-foreground hover:text-primary transition-colors font-display text-sm">{item.title}</a>
                      ) : (
                        <p className="text-foreground font-display text-sm">{item.title}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="font-display text-xl text-foreground mb-5 flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-primary" /> Social Media
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { href: "https://www.facebook.com/profile.php?id=100064738485023", icon: "📘", name: "Facebook", sub: "@Fc Dynamo · 23K+ likes" },
                  { href: "https://www.instagram.com/fc.dynamo.kitui", icon: "📸", name: "Instagram", sub: "@fc.dynamo.kitui" },
                  { href: "https://www.tiktok.com/@fcdynamo015", icon: "🎵", name: "TikTok", sub: "@fcdynamo015" },
                ].map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 premium-card group">
                    <span className="text-2xl">{s.icon}</span>
                    <div className="flex-1">
                      <span className="font-display text-sm text-card-foreground group-hover:text-primary transition-colors">{s.name}</span>
                      <span className="text-xs text-muted-foreground ml-2">{s.sub}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>

              {/* Fan photo */}
              <motion.div
                whileHover={{ y: -4 }}
                className="mt-8 rounded-xl overflow-hidden shadow-dramatic relative group"
              >
                <img
                  src="https://res.cloudinary.com/dbwfwuctp/image/upload/topfans_h25x81.jpg"
                  alt="FC Dynamo top fans"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 font-display text-sm text-primary-foreground tracking-wider text-shadow-sm">
                  🔴⚫ DYNAMO FAITHFUL
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
