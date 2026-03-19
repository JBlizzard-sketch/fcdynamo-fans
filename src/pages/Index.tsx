import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Heart, Shield, Trophy, ArrowRight, Star, MessageCircle, ChevronRight, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import HeroCarousel from "@/components/HeroCarousel";
import StatsWidget from "@/components/StatsWidget";
import FeaturedNews from "@/components/FeaturedNews";
import LiveMatchWidget from "@/components/LiveMatchWidget";
import UpcomingFixtures from "@/components/UpcomingFixtures";
import MOTMPoll from "@/components/MOTMPoll";
import SocialFeed from "@/components/SocialFeed";
import TopPredictors from "@/components/TopPredictors";
import PredictionBanner from "@/components/PredictionBanner";
import WeeklyChallenge from "@/components/WeeklyChallenge";
import MatchCountdown from "@/components/MatchCountdown";
import PlayerCarousel from "@/components/PlayerCarousel";
import FixturesCarousel from "@/components/FixturesCarousel";
import ForumTeaser from "@/components/ForumTeaser";
import PageMeta from "@/components/PageMeta";
import { useStandings } from "@/hooks/use-supabase-data";
import { Skeleton } from "@/components/ui/skeleton";

const AnimatedCounter = ({ target, suffix = "" }: { target: number | string; suffix?: string }) => {
  const num = typeof target === "number" ? target : parseInt(target) || 0;
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  return (
    <motion.span
      onViewportEnter={() => {
        if (started) return;
        setStarted(true);
        const duration = 1200;
        const steps = 30;
        const increment = num / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= num) {
            setCount(num);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }}
      viewport={{ once: true }}
    >
      {typeof target === "number" ? count : target}{suffix}
    </motion.span>
  );
};

const Index = () => {
  const { t } = useTranslation();
  const { data: standings, isLoading: standingsLoading } = useStandings();

  const miniStandings = standings?.slice(0, 5) || [];

  return (
    <main>
      <PageMeta title="Home" description="Dynamo Faithful — the fan-powered hub for FC Dynamo Kitui supporters. Match updates, predictions, forum, gallery & more. By fans, for fans!" />
      <HeroCarousel />
      
      {/* Live match widget */}
      <div className="container mx-auto px-4 -mt-8 relative z-20 mb-8">
        <LiveMatchWidget />
      </div>
      
      <StatsWidget />
      
      {/* Player Carousel - animated squad spotlight */}
      <PlayerCarousel />
      
      {/* Fixtures & Results Carousel */}
      <FixturesCarousel />
      
      <UpcomingFixtures />
      
      <PredictionBanner />

      {/* Mini Standings */}
      <section className="section-padding bg-background section-divider" aria-label="Quick standings">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl text-foreground">Zone B Standings</h3>
                </div>
                <Link to="/fixtures" className="flex items-center gap-1 text-primary font-display text-xs tracking-wide hover:gap-2 transition-all">
                  Full Table <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              {standingsLoading ? (
                <Skeleton className="h-64 w-full rounded-xl" />
              ) : (
                <div className="premium-card-static overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="text-left p-4 font-display text-xs text-muted-foreground tracking-wider">#</th>
                        <th className="text-left p-4 font-display text-xs text-muted-foreground tracking-wider">Team</th>
                        <th className="text-center p-4 font-display text-xs text-muted-foreground tracking-wider">GD</th>
                        <th className="text-center p-4 font-display text-xs text-muted-foreground tracking-wider">Pts</th>
                      </tr>
                    </thead>
                    <tbody>
                      {miniStandings.map((s) => (
                        <tr key={s.id} className={`border-t border-border/50 transition-colors ${s.team === "FC Dynamo" ? "bg-primary/8" : "hover:bg-muted/30"}`}>
                          <td className="p-4 text-muted-foreground font-display">{s.position}</td>
                          <td className={`p-4 font-display ${s.team === "FC Dynamo" ? "text-primary font-bold" : "text-card-foreground"}`}>
                            {s.team}
                            {s.team === "FC Dynamo" && <span className="ml-2 text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">OUR TEAM</span>}
                          </td>
                          <td className="p-4 text-center text-muted-foreground">{s.goal_difference > 0 ? `+${s.goal_difference}` : s.goal_difference}</td>
                          <td className="p-4 text-center font-display font-bold text-foreground">{s.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <FeaturedNews />
      
      {/* Fan Forum Teaser - prominent with live posts */}
      <ForumTeaser />
      
      

      {/* Weekly Challenge */}
      <section className="section-padding bg-background" aria-label="Weekly prediction challenge">
        <div className="container mx-auto px-4 max-w-3xl">
          <WeeklyChallenge />
        </div>
      </section>

      {/* MOTM Poll + Predictors + Social Feed */}
      <section className="section-padding bg-background" aria-label="Fan engagement">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <MOTMPoll />
            <div className="flex flex-col gap-10">
              <MatchCountdown />
              <TopPredictors />
            </div>
            <SocialFeed />
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="section-padding bg-muted" aria-label="Gallery preview">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="red-line mb-4" />
              <h3 className="font-display text-3xl md:text-4xl text-foreground">{t("home.galleryHighlights")}</h3>
            </div>
            <Link to="/gallery" className="flex items-center gap-1 text-primary font-display text-sm tracking-wide hover:gap-2 transition-all">
              {t("home.viewAll")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[180px]">
            {[
              { src: "https://res.cloudinary.com/dbwfwuctp/image/upload/topfans_h25x81.jpg", span: "col-span-2 row-span-2", alt: "FC Dynamo top fans celebrating" },
              { src: "https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans_rdh4pf.jpg", alt: "Mkapa Stadium fans" },
              { src: "https://res.cloudinary.com/dbwfwuctp/image/upload/dynamocert_tqzjol.jpg", alt: "FC Dynamo certificate" },
              { src: "https://res.cloudinary.com/dbwfwuctp/image/upload/subsduringgame_rvilqq.jpg", alt: "Substitutes during match" },
              { src: "https://res.cloudinary.com/dbwfwuctp/image/upload/vokemrsisudynamoteammascot_znpsuo.jpg", alt: "FC Dynamo team mascot" },
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className={`rounded-xl overflow-hidden group ${img.span || ""}`}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section className="relative section-padding overflow-hidden" aria-label="Community">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/teaminhomekits_aa5dkm.jpg" alt="FC Dynamo team" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-secondary/95" />
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="red-line-wide mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-6xl text-secondary-foreground mb-5">
              {t("home.moreThanClub")}
            </h2>
            <p className="text-secondary-foreground/60 max-w-xl mx-auto mb-14 text-lg leading-relaxed">
              {t("home.moreThanClubDesc")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Shield, titleKey: "winningMentality", desc: "We wear our colors with pride — every matchday, every moment.", swahili: "Sisi Ni Waaminifu" },
              { icon: Users, titleKey: "youthDev", desc: "From matchday meetups to community watch parties — we grow together.", swahili: "Pamoja Daima" },
              { icon: Heart, titleKey: "communityFirst", desc: "More than spectators — we are the heartbeat of this club.", swahili: "Jamii Yetu" },
            ].map((item, i) => (
              <motion.div
                key={item.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                viewport={{ once: true }}
                className="glass-dark rounded-2xl p-8 group hover:shadow-glow transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/30 transition-colors">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl text-secondary-foreground mb-3">{t(`home.${item.titleKey}`)}</h3>
                <p className="text-sm text-secondary-foreground/60 mb-2">{item.desc}</p>
                <p className="text-[11px] text-primary/70 font-display tracking-wider italic">{item.swahili}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 mt-14 px-8 py-4 border-2 border-primary/60 text-primary font-display tracking-wider text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 rounded-lg"
            >
              {t("home.learnMore")}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Index;
