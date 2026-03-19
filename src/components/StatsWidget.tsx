import { motion } from "framer-motion";
import { Trophy, TrendingUp, Target, Zap } from "lucide-react";

const stats = [
  { icon: TrendingUp, label: "Zone B Position", value: "3rd", sub: "23 pts · 14 GP · +6 GD", color: "from-primary to-accent" },
  { icon: Trophy, label: "Mashujaa Cup", value: "Winners", sub: "2025 · 1-0 vs AFC Leopards Y", color: "from-dynamo-gold to-dynamo-ember" },
  { icon: Trophy, label: "Div Two Champs", value: "2023/24", sub: "78 pts · Northern Zone", color: "from-primary to-dynamo-ember" },
  { icon: Target, label: "Cup Run", value: "R32", sub: "Mozzart Bet Cup 2026", color: "from-accent to-primary" },
];

const StatsWidget = () => (
  <section className="relative bg-secondary py-0 -mt-1 z-10" aria-label="Quick statistics">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 -mt-12 md:-mt-16">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true }}
            className="glass-premium rounded-2xl p-6 md:p-7 text-center group hover:shadow-glow-lg transition-all duration-700 hover:-translate-y-2 relative overflow-hidden"
          >
            {/* Background glow */}
            <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-16 bg-gradient-to-t ${stat.color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-700`} />
            
            <div className="relative">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:shadow-glow transition-all duration-500`}>
                <stat.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <p className="font-accent text-4xl md:text-5xl text-secondary-foreground leading-none tracking-wide">{stat.value}</p>
              <p className="text-xs text-secondary-foreground/70 mt-2 font-display tracking-wider">{stat.label}</p>
              <p className="text-[10px] text-secondary-foreground/35 mt-1.5 font-body">{stat.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    <div className="h-20 md:h-28" />
  </section>
);

export default StatsWidget;
