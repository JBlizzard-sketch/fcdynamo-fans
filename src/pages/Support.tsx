import { motion } from "framer-motion";
import { Heart, Star, Rocket, Users, Megaphone, HandHeart, Shield, Trophy, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const initiatives = [
  {
    icon: Heart,
    title: "Community Backing Program",
    status: "COMING SOON",
    statusColor: "bg-red-500/90",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
    description:
      "We're building something special — a way for fans to directly power the club's journey. From training kits to youth academies, your support fuels every aspect of FC Dynamo's growth.",
    details: [
      "Monthly & one-time backing tiers",
      "Exclusive backer-only content & updates",
      "Name on the official Supporters Wall",
      "Priority access to special events",
    ],
    cta: null,
  },
  {
    icon: Star,
    title: "Official Merchandise",
    status: "AVAILABLE NOW",
    statusColor: "bg-primary",
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
    description:
      "Every jersey, cap, and scarf you buy directly supports youth development in Kitui County. Wear the badge with pride and show the world where your heart belongs.",
    details: [
      "Home & away kits for 2025/26 season",
      "Training wear, scarves & accessories",
      "Youth sizes available",
      "Proceeds fund grassroots football programs",
    ],
    cta: { label: "Browse the Shop", to: "/shop" },
  },
  {
    icon: Users,
    title: "Fan Membership",
    status: "JOIN NOW",
    statusColor: "bg-accent",
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
    description:
      "Become an official FC Dynamo member and unlock exclusive perks. Your membership strengthens our community and gives you a voice in the club's future.",
    details: [
      "Digital membership card with QR code",
      "Exclusive member content & behind-the-scenes",
      "Early access to tickets & events",
      "Vote on club decisions & MOTM polls",
    ],
    cta: { label: "Become a Member", to: "/join" },
  },
  {
    icon: Megaphone,
    title: "Spread the Word",
    status: "ALWAYS OPEN",
    statusColor: "bg-amber-500/90",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    description:
      "The most powerful support costs nothing. Share our story, invite a friend to a match, post about us on social media. Every mention grows the Dynamo family. Kila mtu ni muhimu!",
    details: [
      "Follow & share on Facebook, Instagram & TikTok",
      "Bring a friend to the next home match",
      "Use #DynamoKitui in your posts",
      "Tag us in your matchday photos",
    ],
    cta: { label: "Follow Us", to: "/contact" },
  },
  {
    icon: HandHeart,
    title: "Volunteer & Matchday Support",
    status: "COMING SOON",
    statusColor: "bg-red-500/90",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    description:
      "Love football and want to give back? We're building a volunteer program for matchdays, events, and community outreach. Be part of something bigger than the game.",
    details: [
      "Matchday steward & welcome crew",
      "Community outreach programs",
      "Youth coaching assistants",
      "Event planning & logistics",
    ],
    cta: null,
  },
  {
    icon: Shield,
    title: "Corporate Partnerships",
    status: "OPEN FOR ENQUIRIES",
    statusColor: "bg-primary/80",
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
    description:
      "Partner with a club that's deeply rooted in its community. Sponsorship, kit branding, matchday activations — let's build something together that benefits Kitui County.",
    details: [
      "Kit & stadium branding opportunities",
      "Matchday hospitality & activations",
      "Co-branded community initiatives",
      "Digital presence across our platforms",
    ],
    cta: { label: "Get in Touch", to: "/contact" },
  },
];

const Support = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0A] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px] pointer-events-none" />
        <div className="container mx-auto px-4 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="font-display text-[10px] tracking-[0.25em] text-primary">THE 12TH MAN</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl text-secondary-foreground mb-4">
              Back the <span className="text-gradient-ember">Dynamo</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
              Every champion needs a community behind them. From wearing the badge to spreading the word,
              here's how you can be part of FC Dynamo's journey to greatness.
            </p>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-8 mt-12"
          >
            {[
              { value: "3rd", label: "Zone B Standings" },
              { value: "Kitui", label: "County Roots" },
              { value: "2024", label: "Division Two Champions" },
              { value: "∞", label: "Fan Love" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="block font-display text-2xl md:text-3xl text-primary">{stat.value}</span>
                <span className="text-[10px] font-display tracking-wider text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="red-line-wide mx-auto mb-4" />
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-2">Ways to Support</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Every contribution — big or small, financial or not — matters. Pick what works for you.
            </p>
          </div>

          <div className="grid gap-6 max-w-4xl mx-auto">
            {initiatives.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className={`premium-card p-6 md:p-8 border ${item.borderColor} relative overflow-hidden group`}
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary/3 to-transparent pointer-events-none rounded-bl-full" />
                <div className="flex flex-col md:flex-row gap-6 relative">
                  {/* Icon & Status */}
                  <div className="flex flex-col items-center md:items-start gap-3 md:w-48 shrink-0">
                    <div className={`w-16 h-16 rounded-2xl ${item.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <item.icon className={`w-8 h-8 ${item.color}`} />
                    </div>
                    <span className={`inline-flex items-center px-3 py-1 ${item.statusColor} text-primary-foreground text-[9px] font-display tracking-[0.15em] rounded-full`}>
                      {item.status}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-display text-xl md:text-2xl text-card-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">{item.description}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Trophy className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                    {item.cta ? (
                      <Link
                        to={item.cta.to}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-display text-xs tracking-wider rounded-lg transition-all hover:scale-105 hover:shadow-glow"
                      >
                        {item.cta.label} <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-muted-foreground/60 font-display text-xs tracking-wider">
                        Details dropping soon — stay tuned ⏳
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <span className="text-5xl mb-6 block">🔴</span>
            <h2 className="font-display text-3xl md:text-4xl text-secondary-foreground mb-4">
              This Is More Than Football
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              FC Dynamo is Kitui's heartbeat. When you support us, you support youth development,
              community pride, and the dream of putting our county on the national stage.
              <span className="block mt-2 text-primary font-display text-sm tracking-wide">Akili ya Ushindi — The Winning Mentality.</span>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/join"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-display tracking-wider rounded-lg transition-all hover:scale-105 hover:shadow-glow"
              >
                <Heart className="w-4 h-4" fill="currentColor" /> Join the Family
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-primary/40 text-primary font-display tracking-wider rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Support;
