import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, CameraOff, CheckCircle, XCircle, ScanLine, Shield, LogOut, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Html5Qrcode } from "html5-qrcode";
import { verifyTicket, redeemTicket } from "@/hooks/use-supabase-data";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

type ScanResult = {
  success: boolean;
  ticketId: string;
  match_label?: string;
  match_date?: string;
  venue?: string;
  phone?: string;
  quantity?: number;
  total?: number;
  status?: string;
  message: string;
};

const AdminVerify = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [cameraError, setCameraError] = useState("");
  const [redeeming, setRedeeming] = useState(false);
  const [manualId, setManualId] = useState("");
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login");
  };

  const verifyManual = async () => {
    if (!manualId.trim()) return;
    const res = await verifyTicket(manualId.trim());
    setResult(res as ScanResult);
  };

  const startScanner = async () => {
    setResult(null);
    setCameraError("");
    try {
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;
      setScanning(true);

      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        async (decodedText) => {
          scanner.stop().catch(() => {});
          setScanning(false);

          let ticketId = decodedText;
          try {
            const parsed = JSON.parse(decodedText);
            ticketId = parsed.id || decodedText;
          } catch {
            // Raw ticket ID string
          }

          const res = await verifyTicket(ticketId);
          setResult(res as ScanResult);
        },
        () => {}
      );
    } catch (err: any) {
      setCameraError(err?.message || "Camera access denied.");
      setScanning(false);
    }
  };

  const stopScanner = () => {
    scannerRef.current?.stop().catch(() => {});
    setScanning(false);
  };

  const markRedeemed = async () => {
    if (!result?.ticketId) return;
    setRedeeming(true);
    const success = await redeemTicket(result.ticketId);
    if (success) {
      setResult({ ...result, success: false, message: "✅ Marked as Redeemed — Entry Complete" });
    } else {
      setResult({ ...result, message: "⚠️ Failed to redeem — try again" });
    }
    setRedeeming(false);
  };

  useEffect(() => {
    return () => { scannerRef.current?.stop().catch(() => {}); };
  }, []);

  return (
    <main>
      <section className="page-hero">
        <div className="absolute inset-0 bg-secondary" />
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-between">
            <div>
              <div className="red-line mb-4" />
              <h1 className="font-display text-4xl md:text-6xl text-primary-foreground text-shadow-hero">
                <Shield className="inline w-8 h-8 mr-3" />Gate Verification
              </h1>
              <p className="text-primary-foreground/60 mt-3">Scan ticket QR codes · Live Supabase verification</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-primary-foreground/40 mb-2 font-display tracking-wider">{user?.email}</p>
              <Button onClick={handleSignOut} variant="outline" size="sm" className="font-display tracking-wider text-xs border-primary/30 text-primary-foreground/70 hover:bg-primary hover:text-primary-foreground">
                <LogOut className="w-3 h-3 mr-1" /> Sign Out
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 max-w-lg">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-6">
            <div className="relative rounded-xl overflow-hidden bg-secondary mb-6" style={{ minHeight: 300 }}>
              <div id="qr-reader" className="w-full" />
              {!scanning && !result && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <ScanLine className="w-16 h-16 text-primary/60 mb-4" />
                  <p className="text-secondary-foreground/70 text-sm font-display tracking-wider">
                    Point camera at QR code for gate verification
                  </p>
                </div>
              )}
            </div>

            {cameraError && (
              <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-xl p-3 mb-4">
                <CameraOff className="w-4 h-4 shrink-0" /> {cameraError}
              </div>
            )}

            <div className="flex gap-3 mb-4">
              {!scanning ? (
                <Button onClick={startScanner} className="flex-1 h-12 font-display tracking-wider rounded-xl shadow-glow">
                  <Camera className="w-5 h-5 mr-2" /> Start Scanner
                </Button>
              ) : (
                <Button onClick={stopScanner} variant="outline" className="flex-1 h-12 font-display tracking-wider rounded-xl">
                  <CameraOff className="w-5 h-5 mr-2" /> Stop Scanner
                </Button>
              )}
            </div>

            {/* Manual ticket ID entry */}
            <div className="flex gap-2 mb-6">
              <input
                type="text"
                placeholder="Enter Ticket ID manually (e.g. DYN-16-XXXX)"
                value={manualId}
                onChange={(e) => setManualId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && verifyManual()}
                className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Button onClick={verifyManual} variant="outline" className="font-display tracking-wider rounded-xl text-xs">
                Verify
              </Button>
            </div>

            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`rounded-xl p-6 border-2 ${
                    result.success ? "bg-green-500/10 border-green-500/30" : "bg-destructive/10 border-destructive/30"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {result.success ? (
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    ) : (
                      <XCircle className="w-8 h-8 text-destructive" />
                    )}
                    <p className="font-display text-lg text-foreground">{result.message}</p>
                  </div>

                  <div className="space-y-1 text-sm text-muted-foreground mb-4">
                    <p><strong className="text-foreground">Ticket ID:</strong> {result.ticketId}</p>
                    {result.match_label && <p><strong className="text-foreground">Match:</strong> {result.match_label}</p>}
                    {result.match_date && <p><strong className="text-foreground">Date:</strong> {result.match_date}</p>}
                    {result.venue && <p><strong className="text-foreground">Venue:</strong> {result.venue}</p>}
                    {result.phone && <p><strong className="text-foreground">Phone:</strong> {result.phone}</p>}
                    {result.quantity && <p><strong className="text-foreground">Qty:</strong> {result.quantity}</p>}
                    {result.status && <p><strong className="text-foreground">Status:</strong> {result.status}</p>}
                  </div>

                  <div className="flex gap-3">
                    {result.success && (
                      <Button
                        onClick={markRedeemed}
                        disabled={redeeming}
                        className="flex-1 h-10 font-display tracking-wider rounded-xl bg-green-600 hover:bg-green-700 text-white"
                      >
                        {redeeming ? "Redeeming..." : "Mark as Redeemed"}
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => { setResult(null); setManualId(""); startScanner(); }}
                      className="flex-1 h-10 font-display tracking-wider rounded-xl"
                    >
                      Scan Next
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-[10px] text-muted-foreground/50 text-center mt-4">
              Live verification via Supabase · 50+ test tickets seeded
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AdminVerify;
