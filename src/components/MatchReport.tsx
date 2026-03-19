import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type MatchReportData = {
  matchId: number;
  headline: string;
  narrative: string;
  keyEvents: { minute: string; event: string; highlight?: boolean }[];
  fanReaction?: string;
  badges?: string[];
  image?: string;
};

interface Props {
  report: MatchReportData;
}

const MatchReport = ({ report }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-3 border-t border-border pt-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm font-display tracking-wide text-primary hover:text-accent transition-colors w-full text-left"
      >
        <Flame className="w-4 h-4" />
        <span>Match Report</span>
        <ChevronDown className={`w-4 h-4 ml-auto transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-4">
              {report.badges && report.badges.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {report.badges.map((b) => (
                    <Badge key={b} variant="default" className="text-[10px] font-display tracking-wider">
                      {b}
                    </Badge>
                  ))}
                </div>
              )}

              {report.image && (
                <div className="rounded-lg overflow-hidden">
                  <img src={report.image} alt={report.headline} className="w-full h-48 object-cover" loading="lazy" />
                </div>
              )}

              <p className="font-display text-base text-foreground">{report.headline}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{report.narrative}</p>

              {report.keyEvents.length > 0 && (
                <div className="space-y-2">
                  <p className="font-display text-xs tracking-wider text-muted-foreground">KEY EVENTS</p>
                  {report.keyEvents.map((e, i) => (
                    <div key={i} className={`flex items-start gap-3 text-sm ${e.highlight ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                      <span className="font-display text-xs bg-muted px-2 py-0.5 rounded shrink-0">{e.minute}</span>
                      <span>{e.event}</span>
                    </div>
                  ))}
                </div>
              )}

              {report.fanReaction && (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <p className="text-xs font-display tracking-wider text-primary mb-1">FAN REACTION 🔥</p>
                  <p className="text-sm text-foreground italic">"{report.fanReaction}"</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MatchReport;
