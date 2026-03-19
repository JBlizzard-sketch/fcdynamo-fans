import { motion } from "framer-motion";
import { Heart, Rocket, Star, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const SupportTeaser = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden" aria-label="Support the club">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="red-line-wide mx-auto mb-4" />
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-2">Stand With the Team</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Every fan counts. Here's how the faithful can make a difference.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              icon: Heart,
              title: "Fuel the Dream",
              hint: "Community backing program launching soon",
              desc: "Your belief powers every training session, every match, every trophy run. Something big is coming for true supporters.",
              tag: "COMING SOON",
              color: "text-red-500",
              bgColor: "bg-red-500/10",
            },
            {
              icon: Star,
              title: "Wear the Badge",
              hint: "Official merch & supporter kits",
              desc: "Rep Dynamo colors with pride. Every kit sold directly supports youth development in Kitui County.",
              tag: "SHOP OPEN",
              color: "text-primary",
              bgColor: "bg-primary/10",
              link: "/shop",
            },
            {
              icon: Rocket,
              title: "Spread the Word",
              hint: "Share, invite, grow the family",
              desc: "Follow us, share match days, bring a friend. The bigger our family, the louder our roar. Kila mtu ni muhimu!",
              tag: "JOIN US",
              color: "text-amber-500",
              bgColor: "bg-amber-500/10",
              link: "/contact",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="premium-card p-6 text-center group relative"
            >
              {item.tag === "COMING SOON" && (
                <div className="absolute -top-0.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-500/90 text-primary-foreground text-[9px] font-display tracking-[0.2em] rounded-full shadow-glow animate-pulse">
                    🔥 {item.tag}
                  </span>
                </div>
              )}
              <div className={`w-14 h-14 rounded-xl ${item.bgColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className={`w-7 h-7 ${item.color}`} />
              </div>
              <h3 className="font-display text-xl text-card-foreground mb-1">{item.title}</h3>
              <p className="text-[11px] font-display tracking-wider text-primary/70 mb-3">{item.hint}</p>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.desc}</p>
              {item.link ? (
                <Link
                  to={item.link}
                  className="inline-flex items-center gap-1 text-primary font-display text-xs tracking-wider hover:gap-2 transition-all"
                >
                  {item.tag === "SHOP OPEN" ? "Browse Merch" : "Get Involved"} <ChevronRight className="w-3 h-3" />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 text-muted-foreground/60 font-display text-xs tracking-wider cursor-default">
                  Stay tuned — details dropping soon ⏳
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Subtle inline banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-10 max-w-2xl mx-auto"
        >
          <div className="glass rounded-xl px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🤝</span>
              <div>
                <p className="font-display text-sm text-foreground">Want to learn about all the ways to support?</p>
                <p className="text-xs text-muted-foreground">Partnerships, volunteering, merch & more.</p>
              </div>
            </div>
            <Link to="/support" className="shrink-0 px-4 py-2 border border-primary/40 text-primary font-display text-xs tracking-wider rounded-lg hover:bg-primary hover:text-primary-foreground transition-all">
              View All Initiatives
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SupportTeaser;
