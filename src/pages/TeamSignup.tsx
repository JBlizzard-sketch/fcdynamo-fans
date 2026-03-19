import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, UserPlus, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const positions = ["Goalkeeper", "Defender", "Midfielder", "Forward", "Coach", "Staff"];

const TeamSignup = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [form, setForm] = useState({ full_name: "", phone: "", position: "", jersey_number: "", requested_role: "player" as string });
  const [step, setStep] = useState<"auth" | "details" | "done">(user ? "details" : "auth");
  const [loading, setLoading] = useState(false);

  // Check if already submitted
  const { data: existingRequest } = useQuery({
    queryKey: ["team-signup-request", user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("team_signup_requests").select("*").eq("user_id", user!.id).maybeSingle();
      return data;
    },
    enabled: !!user,
  });

  const handleAuth = async () => {
    setLoading(true);
    try {
      // Try to sign up with temporary password pattern
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin },
      });
      if (error) {
        // Maybe they already have an account, try sign in
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
      }
      setStep("details");
    } catch (e: any) {
      toast({ title: "Auth Error", description: e.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("team_signup_requests").insert({
        user_id: user.id,
        full_name: form.full_name,
        phone: form.phone || null,
        position: form.position || null,
        jersey_number: form.jersey_number ? parseInt(form.jersey_number) : null,
        requested_role: form.requested_role as any,
      } as any);
      if (error) throw error;
      setStep("done");
      toast({ title: "Request submitted! ⚽" });
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (existingRequest) {
    return (
      <main>
        <section className="page-hero">
          <div className="absolute inset-0">
            <div className="w-full h-full bg-gradient-to-br from-[#0A0A0A] via-secondary to-[#0A0A0A]" />
            <div className="absolute inset-0 noise-overlay opacity-40" />
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
          </div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="font-display text-4xl text-primary-foreground mb-4">Request Already Submitted</h1>
            <p className="text-primary-foreground/60 mb-2">
              Status: <span className="font-display text-primary uppercase">{existingRequest.status}</span>
            </p>
            <p className="text-primary-foreground/40 text-sm">
              {existingRequest.status === "pending"
                ? "An admin will review your request shortly."
                : existingRequest.status === "approved"
                ? "You've been approved! Head to the Team Forum."
                : "Your request was not approved. Contact admin for details."}
            </p>
            {existingRequest.status === "approved" && (
              <Link to="/team-forum">
                <Button className="mt-6 gradient-ember text-primary-foreground font-display">Go to Team Forum</Button>
              </Link>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="page-hero">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-[#0A0A0A] via-secondary to-[#0A0A0A]" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">TEAM PORTAL</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl text-primary-foreground text-shadow-hero text-center leading-[0.9] mb-6">
              Team <span className="text-gradient-ember">Sign Up</span>
            </h1>
            <p className="text-primary-foreground/50 text-center mb-8">
              Join the FC Dynamo internal team platform. Admin approval required.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 max-w-md">
          {step === "done" ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
              <h2 className="font-display text-2xl text-foreground mb-3">Request Submitted!</h2>
              <p className="text-muted-foreground">An admin will review and approve your registration. You'll receive access once approved.</p>
              <p className="text-xs text-muted-foreground/60 mt-4">Default password pattern: Dynamo + first initial + 2026 (e.g., DynamoJ2026)</p>
            </motion.div>
          ) : step === "auth" ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-8 space-y-5">
              <h2 className="font-display text-xl text-foreground text-center">Step 1: Create Account</h2>
              <p className="text-xs text-muted-foreground text-center">
                Suggested password: <code className="bg-muted px-2 py-0.5 rounded text-primary">Dynamo[FirstInitial]2026</code>
              </p>
              <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" type="email" />
              <Input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (min 6 chars)" type="password" />
              <Button onClick={handleAuth} disabled={loading || !email || password.length < 6} className="w-full gradient-ember text-primary-foreground font-display">
                <UserPlus className="w-4 h-4 mr-2" /> {loading ? "Creating..." : "Create Account"}
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Already have an account? <Link to="/join" className="text-primary hover:underline">Sign in here</Link> first.
              </p>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-8 space-y-5">
              <h2 className="font-display text-xl text-foreground text-center">Step 2: Your Details</h2>
              <p className="text-xs text-muted-foreground text-center">Signed in as {user?.email}</p>
              <Input value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} placeholder="Full Name *" />
              <Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Phone (optional)" />
              <Select value={form.requested_role} onValueChange={v => setForm(f => ({ ...f, requested_role: v }))}>
                <SelectTrigger><SelectValue placeholder="Role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="player">Player</SelectItem>
                  <SelectItem value="coach">Coach</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                </SelectContent>
              </Select>
              <Select value={form.position} onValueChange={v => setForm(f => ({ ...f, position: v }))}>
                <SelectTrigger><SelectValue placeholder="Position (optional)" /></SelectTrigger>
                <SelectContent>
                  {positions.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input value={form.jersey_number} onChange={e => setForm(f => ({ ...f, jersey_number: e.target.value }))} placeholder="Jersey Number (optional)" type="number" />
              <Button onClick={handleSubmit} disabled={loading || !form.full_name} className="w-full gradient-ember text-primary-foreground font-display">
                {loading ? "Submitting..." : "Submit for Approval"}
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
};

export default TeamSignup;
