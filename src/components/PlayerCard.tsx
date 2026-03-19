import { useState } from "react";
import { motion } from "framer-motion";
import { User, ChevronDown, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export type DetailedPlayer = {
  id: number;
  name: string;
  position: string;
  number: number;
  nationality: string;
  dob?: string;
  height?: string;
  bio: string;
  highlight?: string;
  goals: number;
  assists: number;
  appearances?: number;
  cleanSheets?: number;
  badges?: string[];
  nickname?: string;
  image?: string;
  detailed: true;
};

export type LightPlayer = {
  id: number;
  name: string;
  position: string;
  number: number;
  bio: string;
  goals?: number;
  assists?: number;
  nickname?: string;
  image?: string;
  detailed?: false;
};

export type Player = DetailedPlayer | LightPlayer;

interface Props {
  player: Player;
  index: number;
}

const PlayerCard = ({ player, index }: Props) => {
  const [expanded, setExpanded] = useState(false);
  const isDetailed = "detailed" in player && player.detailed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="bg-card border border-border rounded-lg overflow-hidden group hover:shadow-elevated hover:border-primary/30 transition-all duration-300"
    >
      {/* Player visual header */}
      <div className="relative h-44 overflow-hidden">
        {player.image ? (
          <img src={player.image} alt={player.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        ) : (
          <div className="gradient-hero w-full h-full flex items-center justify-center">
            <User className="w-20 h-20 text-primary-foreground/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 font-display text-4xl text-primary-foreground/60">
          #{player.number}
        </span>
        {isDetailed && (
          <div className="absolute top-3 right-3">
            <Badge className="text-[9px] font-display tracking-wider bg-primary text-primary-foreground border-0 shadow-elevated">
              ⭐ KEY PLAYER
            </Badge>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display text-xl text-card-foreground">{player.name}</h3>
          <span className="text-[10px] font-display tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded">
            {player.position}
          </span>
        </div>

        {player.nickname && (
          <p className="text-xs text-primary font-display tracking-wide mb-2">"{player.nickname}"</p>
        )}

        <p className="text-sm text-muted-foreground mb-3">{player.bio}</p>

        {/* Stats row */}
        {(player.goals !== undefined || (isDetailed && (player as DetailedPlayer).appearances)) && (
          <div className="flex gap-4 text-xs text-muted-foreground mb-3">
            {player.goals !== undefined && (
              <span><strong className="text-foreground">{player.goals}</strong> Goals</span>
            )}
            {player.assists !== undefined && (
              <span><strong className="text-foreground">{player.assists}</strong> Assists</span>
            )}
            {isDetailed && (player as DetailedPlayer).appearances && (
              <span><strong className="text-foreground">{(player as DetailedPlayer).appearances}</strong> Apps</span>
            )}
            {isDetailed && (player as DetailedPlayer).cleanSheets !== undefined && (player as DetailedPlayer).cleanSheets! > 0 && (
              <span><strong className="text-foreground">{(player as DetailedPlayer).cleanSheets}</strong> CS</span>
            )}
          </div>
        )}

        {/* Expandable detail for key players */}
        {isDetailed && (
          <>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-xs font-display tracking-wide text-primary hover:text-accent transition-colors"
            >
              Full Profile
              <ChevronDown className={`w-3 h-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 mt-3 border-t border-border space-y-2 text-sm">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Nationality:</span>
                        <span className="text-foreground ml-1">{(player as DetailedPlayer).nationality}</span>
                      </div>
                      {(player as DetailedPlayer).dob && (
                        <div>
                          <span className="text-muted-foreground">DOB:</span>
                          <span className="text-foreground ml-1">{(player as DetailedPlayer).dob}</span>
                        </div>
                      )}
                      {(player as DetailedPlayer).height && (
                        <div>
                          <span className="text-muted-foreground">Height:</span>
                          <span className="text-foreground ml-1">{(player as DetailedPlayer).height}</span>
                        </div>
                      )}
                    </div>

                    {(player as DetailedPlayer).highlight && (
                      <div className="bg-primary/5 border border-primary/20 rounded p-3">
                        <p className="text-xs font-display tracking-wider text-primary mb-1">CAREER HIGHLIGHT</p>
                        <p className="text-xs text-foreground">{(player as DetailedPlayer).highlight}</p>
                      </div>
                    )}

                    {(player as DetailedPlayer).badges && (
                      <div className="flex flex-wrap gap-1">
                        {(player as DetailedPlayer).badges!.map((b) => (
                          <Badge key={b} variant="secondary" className="text-[9px]">{b}</Badge>
                        ))}
                      </div>
                    )}

                    <Link
                      to={`/squad/${player.id}`}
                      className="inline-flex items-center gap-1 text-[10px] text-primary font-display tracking-wider hover:underline mt-1"
                    >
                      <ExternalLink className="w-3 h-3" /> View Full Profile
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default PlayerCard;
