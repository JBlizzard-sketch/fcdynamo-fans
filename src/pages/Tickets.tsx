import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Download, Phone, Hash, MapPin, Calendar, CheckCircle, AlertCircle, User, Share2, Search, ArrowLeft, Clock } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHomeFixtures, useSetting } from "@/hooks/use-supabase-data";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type TicketData = {
  id: string;
  matchId: string;
  matchLabel: string;
  date: string;
  venue: string;
  quantity: number;
  phone: string;
  buyerName: string;
  total: number;
  unitPrice: number;
  status: "paid";
  createdAt: string;
};

type ExistingTicket = {
  ticket_id: string;
  match_label: string;
  match_date: string;
  venue: string;
  phone: string;
  buyer_name: string | null;
  quantity: number;
  total: number;
  unit_price: number;
  status: string;
  created_at: string | null;
};

const statusColors: Record<string, string> = {
  paid: "bg-green-500/15 text-green-600 border-green-500/30",
  used: "bg-muted text-muted-foreground border-border",
  cancelled: "bg-destructive/15 text-destructive border-destructive/30",
  expired: "bg-yellow-500/15 text-yellow-600 border-yellow-500/30",
};

const Tickets = () => {
  const [selectedMatch, setSelectedMatch] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [phone, setPhone] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [paying, setPaying] = useState(false);
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [error, setError] = useState("");
  const qrRef = useRef<HTMLDivElement>(null);

  // My Tickets lookup
  const [lookupPhone, setLookupPhone] = useState("");
  const [myTickets, setMyTickets] = useState<ExistingTicket[] | null>(null);
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState("");

  const { data: mkapaMatches, isLoading: matchesLoading } = useHomeFixtures();
  const { data: ticketPrice } = useSetting("ticket_price");
  const price = ticketPrice ? parseInt(ticketPrice) : 50;

  const match = mkapaMatches?.find((m) => m.id === selectedMatch);
  const total = quantity * price;

  const handlePay = async () => {
    setError("");
    if (!buyerName.trim()) return setError("Please enter your name.");
    if (!match) return setError("Please select a match.");
    if (!phone || phone.length < 10) return setError("Enter a valid phone number (e.g. 0712345678).");
    if (quantity < 1 || quantity > 10) return setError("Quantity must be 1–10.");

    setPaying(true);
    await new Promise((r) => setTimeout(r, 2200));

    const ticketId = `DYN-${match.match_number || "X"}-${Date.now().toString(36).toUpperCase()}`;

    const { error: insertError } = await supabase.from("tickets").insert({
      ticket_id: ticketId,
      fixture_id: match.id,
      match_label: `${match.home_team} vs ${match.away_team}`,
      match_date: match.date,
      venue: match.venue,
      phone,
      buyer_name: buyerName.trim(),
      quantity,
      unit_price: price,
      total,
      status: "paid" as any,
    });

    if (insertError) {
      setError("Failed to save ticket. Please try again.");
      setPaying(false);
      return;
    }

    setTicket({
      id: ticketId,
      matchId: match.id,
      matchLabel: `${match.home_team} vs ${match.away_team}`,
      date: match.date,
      venue: match.venue,
      quantity,
      phone,
      buyerName: buyerName.trim(),
      total,
      unitPrice: price,
      status: "paid",
      createdAt: new Date().toISOString(),
    });
    setPaying(false);
  };

  const lookupTickets = async () => {
    setLookupError("");
    const cleanPhone = lookupPhone.trim();
    if (!cleanPhone || cleanPhone.length < 10) {
      setLookupError("Enter a valid phone number.");
      return;
    }
    setLookingUp(true);
    const { data, error } = await supabase
      .from("tickets")
      .select("ticket_id, match_label, match_date, venue, phone, buyer_name, quantity, total, unit_price, status, created_at")
      .eq("phone", cleanPhone)
      .order("created_at", { ascending: false });

    if (error || !data?.length) {
      setLookupError("No tickets found for this phone number.");
      setMyTickets(null);
    } else {
      setMyTickets(data as ExistingTicket[]);
    }
    setLookingUp(false);
  };

  const downloadTicket = useCallback(() => {
    if (!qrRef.current || !ticket) return;
    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;

    const exportCanvas = document.createElement("canvas");
    const ctx = exportCanvas.getContext("2d")!;
    const w = 440;
    const h = 680;
    exportCanvas.width = w;
    exportCanvas.height = h;

    // Background
    ctx.fillStyle = "#0A0A0A";
    ctx.fillRect(0, 0, w, h);

    // Top accent bar
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#FF0000");
    grad.addColorStop(1, "#CC0000");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, 8);

    // Header
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 26px Oswald, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("FC DYNAMO KITUI", w / 2, 50);
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#888888";
    ctx.fillText("🎫 MATCH DAY TICKET", w / 2, 72);

    // Divider
    ctx.strokeStyle = "#333333";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(30, 90);
    ctx.lineTo(w - 30, 90);
    ctx.stroke();
    ctx.setLineDash([]);

    // Match info
    ctx.textAlign = "left";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(ticket.matchLabel, 30, 125);

    ctx.font = "13px sans-serif";
    ctx.fillStyle = "#BBBBBB";
    ctx.fillText(`📅  ${ticket.date}`, 30, 152);
    ctx.fillText(`📍  ${ticket.venue}`, 30, 174);
    ctx.fillText(`👤  ${ticket.buyerName}`, 30, 196);
    ctx.fillText(`📱  ${ticket.phone}`, 30, 218);

    // Ticket details box
    ctx.fillStyle = "#1A1A1A";
    ctx.beginPath();
    ctx.roundRect(30, 240, w - 60, 60, 10);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${ticket.quantity} Ticket${ticket.quantity > 1 ? "s" : ""}`, w / 4, 270);
    ctx.fillText(`KSh ${ticket.total.toLocaleString()}`, w / 2, 270);
    ctx.fillStyle = "#00CC66";
    ctx.fillText("PAID ✓", (3 * w) / 4, 270);

    ctx.fillStyle = "#666666";
    ctx.font = "10px sans-serif";
    ctx.fillText(`${ticket.quantity} × KSh ${ticket.unitPrice}`, w / 4, 288);
    ctx.fillText("Total", w / 2, 288);
    ctx.fillText("Status", (3 * w) / 4, 288);

    // QR Code
    const qrSize = 200;
    const qrX = (w - qrSize) / 2;
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.roundRect(qrX - 12, 318, qrSize + 24, qrSize + 24, 12);
    ctx.fill();
    ctx.drawImage(canvas, qrX, 330, qrSize, qrSize);

    // Ticket ID
    ctx.fillStyle = "#FF0000";
    ctx.font = "bold 12px monospace";
    ctx.textAlign = "center";
    ctx.fillText(ticket.id, w / 2, 568);

    // Footer
    ctx.fillStyle = "#FF0000";
    ctx.font = "bold 14px Oswald, sans-serif";
    ctx.fillText("AKILI YA USHINDI 🔴⚫", w / 2, 600);
    ctx.fillStyle = "#555555";
    ctx.font = "11px sans-serif";
    ctx.fillText("Present this QR code at the gate for entry", w / 2, 624);
    ctx.fillText("fcdynamo.lovable.app/tickets", w / 2, 644);

    // Bottom accent bar
    ctx.fillStyle = grad;
    ctx.fillRect(0, h - 8, w, 8);

    const link = document.createElement("a");
    link.download = `ticket-${ticket.id}.jpg`;
    link.href = exportCanvas.toDataURL("image/jpeg", 0.95);
    link.click();
  }, [ticket]);

  const shareWhatsApp = () => {
    if (!ticket) return;
    const text = `🎫 FC Dynamo Kitui Ticket\n\n🏟 ${ticket.matchLabel}\n📅 ${ticket.date}\n📍 ${ticket.venue}\n👤 ${ticket.buyerName}\n🎫 ${ticket.quantity} ticket${ticket.quantity > 1 ? "s" : ""}\n💰 KSh ${ticket.total}\n🆔 ${ticket.id}\n\nGet yours at fcdynamo.lovable.app/tickets`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const qrData = ticket
    ? JSON.stringify({ id: ticket.id, match: ticket.matchLabel, date: ticket.date, venue: ticket.venue, phone: ticket.phone, qty: ticket.quantity, total: ticket.total })
    : "";

  const resetForm = () => {
    setTicket(null);
    setPhone("");
    setSelectedMatch("");
    setQuantity(1);
    setBuyerName("");
  };

  return (
    <main>
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans3_nllyeg.jpg" alt="Mkapa Stadium" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="red-line-wide" />
            <span className="font-accent text-primary text-sm tracking-[0.3em]">MATCH DAY</span>
          </div>
          <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
            <Ticket className="inline w-10 h-10 mr-3" />Match <span className="text-gradient-ember">Tickets</span>
          </h1>
          <p className="text-primary-foreground/50 mt-4 text-lg">Mkapa Stadium Home Games · KSh {price} per ticket</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 max-w-2xl">
          <Tabs defaultValue="buy" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="buy" className="font-display tracking-wider">
                <Ticket className="w-4 h-4 mr-2" /> Buy Tickets
              </TabsTrigger>
              <TabsTrigger value="lookup" className="font-display tracking-wider">
                <Search className="w-4 h-4 mr-2" /> My Tickets
              </TabsTrigger>
            </TabsList>

            {/* ========== BUY TAB ========== */}
            <TabsContent value="buy">
              <AnimatePresence mode="wait">
                {!ticket ? (
                  <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="premium-card p-8">
                    <h2 className="font-display text-2xl text-foreground mb-6">Purchase Tickets</h2>

                    <div className="space-y-5">
                      <div>
                        <label className="font-display text-sm text-muted-foreground tracking-wider mb-2 block">
                          <User className="inline w-4 h-4 mr-1" />Your Name
                        </label>
                        <Input
                          placeholder="e.g. John Mutua"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value.slice(0, 100))}
                          className="rounded-xl h-12"
                        />
                      </div>

                      <div>
                        <label className="font-display text-sm text-muted-foreground tracking-wider mb-2 block">Select Match</label>
                        {matchesLoading ? (
                          <Skeleton className="h-12 w-full rounded-xl" />
                        ) : mkapaMatches?.length === 0 ? (
                          <div className="bg-muted/50 rounded-xl p-4 text-center text-muted-foreground text-sm">
                            No upcoming home games available. Check back soon!
                          </div>
                        ) : (
                          <select
                            value={selectedMatch}
                            onChange={(e) => setSelectedMatch(e.target.value)}
                            className="w-full bg-muted rounded-xl px-4 py-3 h-12 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                          >
                            <option value="">— Choose a home game —</option>
                            {mkapaMatches?.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.date} · {m.home_team} vs {m.away_team}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="font-display text-sm text-muted-foreground tracking-wider mb-2 block">
                            <Hash className="inline w-4 h-4 mr-1" />Quantity (1–10)
                          </label>
                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              className="rounded-xl h-12 w-12"
                              onClick={() => setQuantity(Math.max(1, quantity - 1))}
                              disabled={quantity <= 1}
                            >
                              −
                            </Button>
                            <div className="flex-1 bg-muted rounded-xl h-12 flex items-center justify-center font-display text-xl text-foreground">
                              {quantity}
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              className="rounded-xl h-12 w-12"
                              onClick={() => setQuantity(Math.min(10, quantity + 1))}
                              disabled={quantity >= 10}
                            >
                              +
                            </Button>
                          </div>
                        </div>
                        <div>
                          <label className="font-display text-sm text-muted-foreground tracking-wider mb-2 block">
                            <Phone className="inline w-4 h-4 mr-1" />Phone (M-Pesa)
                          </label>
                          <Input
                            type="tel"
                            placeholder="0712345678"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/[^0-9+]/g, "").slice(0, 13))}
                            className="rounded-xl h-12"
                          />
                        </div>
                      </div>

                      {match && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="bg-muted/50 rounded-xl p-4 flex items-center gap-3 text-sm"
                        >
                          <MapPin className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-muted-foreground">{match.venue}</span>
                          <Calendar className="w-4 h-4 text-primary ml-auto shrink-0" />
                          <span className="text-muted-foreground">{match.date}</span>
                        </motion.div>
                      )}

                      <div className="bg-primary/10 rounded-xl p-5 text-center">
                        <p className="font-display text-4xl text-primary">KSh {total.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground mt-1">{quantity} ticket{quantity > 1 ? "s" : ""} × KSh {price}</p>
                      </div>

                      {error && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-xl p-3">
                          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
                        </motion.div>
                      )}

                      <Button
                        onClick={handlePay}
                        disabled={paying}
                        className="w-full h-14 text-lg font-display tracking-wider rounded-xl shadow-glow"
                      >
                        {paying ? (
                          <span className="flex items-center gap-2">
                            <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            Processing M-Pesa...
                          </span>
                        ) : (
                          `Pay KSh ${total.toLocaleString()} via M-Pesa`
                        )}
                      </Button>

                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="confirmation" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="premium-card p-8 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-4"
                    >
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </motion.div>
                    <h2 className="font-display text-2xl text-foreground mb-2">Ticket Confirmed! 🎉</h2>
                    <p className="text-muted-foreground mb-6">Ushindi unasubiri — see you at Mkapa!</p>

                    <div className="bg-muted/50 rounded-xl p-5 mb-6 text-left space-y-2.5 text-sm">
                      <div className="flex justify-between"><span className="text-muted-foreground">Match</span><span className="text-foreground font-medium">{ticket.matchLabel}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span className="text-foreground">{ticket.date}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Venue</span><span className="text-foreground">{ticket.venue}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Name</span><span className="text-foreground">{ticket.buyerName}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Phone</span><span className="text-foreground">{ticket.phone}</span></div>
                      <div className="border-t border-border my-2" />
                      <div className="flex justify-between"><span className="text-muted-foreground">Tickets</span><span className="text-foreground">{ticket.quantity} × KSh {ticket.unitPrice}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Total</span><span className="text-primary font-display text-lg">KSh {ticket.total.toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Ticket ID</span><span className="text-foreground font-mono text-xs">{ticket.id}</span></div>
                    </div>

                    <div ref={qrRef} className="inline-block bg-white p-5 rounded-xl mb-6 shadow-md">
                      <QRCodeCanvas value={qrData} size={200} level="H" includeMargin />
                    </div>

                    <p className="text-xs text-muted-foreground mb-5">Present this QR code at the gate for entry</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Button onClick={downloadTicket} className="h-12 font-display tracking-wider rounded-xl shadow-glow">
                        <Download className="w-4 h-4 mr-2" /> Download
                      </Button>
                      <Button onClick={shareWhatsApp} variant="secondary" className="h-12 font-display tracking-wider rounded-xl">
                        <Share2 className="w-4 h-4 mr-2" /> WhatsApp
                      </Button>
                      <Button variant="outline" onClick={resetForm} className="h-12 font-display tracking-wider rounded-xl">
                        <Ticket className="w-4 h-4 mr-2" /> Buy More
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </TabsContent>

            {/* ========== LOOKUP TAB ========== */}
            <TabsContent value="lookup">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-8">
                <h2 className="font-display text-2xl text-foreground mb-2">Find My Tickets</h2>
                <p className="text-muted-foreground text-sm mb-6">Enter the phone number you used to purchase tickets.</p>

                <div className="flex gap-2 mb-6">
                  <Input
                    type="tel"
                    placeholder="0712345678"
                    value={lookupPhone}
                    onChange={(e) => setLookupPhone(e.target.value.replace(/[^0-9+]/g, "").slice(0, 13))}
                    onKeyDown={(e) => e.key === "Enter" && lookupTickets()}
                    className="rounded-xl h-12"
                  />
                  <Button onClick={lookupTickets} disabled={lookingUp} className="h-12 px-6 font-display tracking-wider rounded-xl">
                    {lookingUp ? (
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    ) : (
                      <Search className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                {lookupError && (
                  <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-xl p-3 mb-4">
                    <AlertCircle className="w-4 h-4 shrink-0" /> {lookupError}
                  </div>
                )}

                {myTickets && (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground font-display tracking-wider">
                      {myTickets.length} ticket{myTickets.length !== 1 ? "s" : ""} found
                    </p>
                    {myTickets.map((t) => (
                      <motion.div
                        key={t.ticket_id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-muted/50 rounded-xl p-4 border border-border"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <p className="font-medium text-foreground text-sm">{t.match_label}</p>
                          <Badge variant="outline" className={`text-[10px] shrink-0 ${statusColors[t.status] || ""}`}>
                            {t.status.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-1 text-xs text-muted-foreground">
                          <span>📅 {t.match_date}</span>
                          <span>📍 {t.venue}</span>
                          <span>🎫 {t.quantity} ticket{t.quantity > 1 ? "s" : ""}</span>
                          <span>💰 KSh {t.total.toLocaleString()}</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="font-mono text-[10px] text-muted-foreground">{t.ticket_id}</span>
                          {t.created_at && (
                            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {new Date(t.created_at).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
};

export default Tickets;
