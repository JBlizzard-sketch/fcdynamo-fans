import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, ArrowRight, Shield, Star, Crown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import WelcomeCelebration from "@/components/WelcomeCelebration";

const FanAuth = () => {
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationName, setCelebrationName] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  if (user) {
    navigate("/membership");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
          emailRedirectTo: window.location.origin,
        },
      });
      if (error) {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      } else {
        const name = displayName || email.split("@")[0];
        setCelebrationName(name);
        setShowCelebration(true);
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      } else {
        const name = data.user?.user_metadata?.display_name || email.split("@")[0];
        setCelebrationName(name);
        setShowCelebration(true);
      }
    }
    setLoading(false);
  };

  const tiers = [
    { icon: Shield, name: "Free", desc: "Basic access, MOTM voting, match notifications", color: "text-muted-foreground" },
    { icon: Star, name: "Premium", desc: "Exclusive content, behind-the-scenes, early ticket access", color: "text-primary" },
    { icon: Crown, name: "VIP", desc: "All Premium perks + meet & greet, signed merchandise", color: "text-accent" },
  ];

  return (
    <main>
      {showCelebration && (
        <WelcomeCelebration
          displayName={celebrationName}
          onClose={() => { setShowCelebration(false); navigate("/membership"); }}
        />
      )}
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans_rdh4pf.jpg" alt="Mkapa fans" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">SEASON MEMBERSHIP</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              Join the <span className="text-gradient-ember">Family</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg">Become part of the FC Dynamo community</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Auth form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="premium-card-glow p-8">
                <div className="flex gap-2 mb-8">
                  {(["signup", "login"] as const).map(m => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`flex-1 py-2.5 font-display text-sm tracking-wide rounded-full transition-all ${
                        mode === m ? "bg-primary text-primary-foreground shadow-glow" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {m === "signup" ? "Sign Up" : "Log In"}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === "signup" && (
                    <div>
                      <label className="text-xs font-display text-muted-foreground tracking-wider mb-1.5 block">Display Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          value={displayName}
                          onChange={e => setDisplayName(e.target.value)}
                          placeholder="Your name"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="text-xs font-display text-muted-foreground tracking-wider mb-1.5 block">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="fan@fcdynamo.com"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-display text-muted-foreground tracking-wider mb-1.5 block">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="pl-10"
                        required
                        minLength={6}
                      />
                    </div>
                  </div>
                  <Button type="submit" disabled={loading} className="w-full gradient-ember text-primary-foreground font-display tracking-wider shadow-glow">
                    {loading ? "Loading..." : mode === "signup" ? "Create Account" : "Sign In"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Membership tiers */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <h3 className="font-display text-2xl text-foreground mb-6">Membership Tiers</h3>
              <div className="space-y-4">
                {tiers.map((tier, i) => (
                  <motion.div
                    key={tier.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="premium-card-static p-5 flex items-start gap-4"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center ${tier.color}`}>
                      <tier.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg text-foreground">{tier.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{tier.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FanAuth;
