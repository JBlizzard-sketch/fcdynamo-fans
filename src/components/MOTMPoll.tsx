import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, CheckCircle, Star } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

type PollData = {
  id: string;
  fixture_id: string;
  is_active: boolean;
  fixture: { home_team: string; away_team: string; score: string; date: string };
};

type VoteCount = { player_id: string; player_name: string; player_image: string | null; player_number: number; count: number };

const MOTMPoll = () => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);

  // Get active poll
  const { data: poll, isLoading: pollLoading } = useQuery({
    queryKey: ["motm_active_poll"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("motm_polls")
        .select("id, fixture_id, is_active, fixtures(home_team, away_team, score, date)")
        .eq("is_active", true)
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return {
        id: data.id,
        fixture_id: data.fixture_id,
        is_active: data.is_active,
        fixture: data.fixtures as any,
      } as PollData;
    },
  });

  // Get vote counts for this poll
  const { data: voteCounts } = useQuery({
    queryKey: ["motm_votes", poll?.id],
    enabled: !!poll?.id,
    queryFn: async () => {
      // Get all votes grouped
      const { data: votes, error } = await supabase
        .from("motm_votes")
        .select("player_id, players(name, image, number)")
        .eq("poll_id", poll!.id);
      if (error) throw error;

      const countMap: Record<string, VoteCount> = {};
      (votes || []).forEach((v: any) => {
        if (!countMap[v.player_id]) {
          countMap[v.player_id] = {
            player_id: v.player_id,
            player_name: v.players?.name || "Unknown",
            player_image: v.players?.image || null,
            player_number: v.players?.number || 0,
            count: 0,
          };
        }
        countMap[v.player_id].count++;
      });
      return Object.values(countMap).sort((a, b) => b.count - a.count);
    },
    refetchInterval: 10000,
  });

  // Get FC Dynamo players for voting
  const { data: players } = useQuery({
    queryKey: ["motm_players"],
    enabled: !!poll && !hasVoted,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("players")
        .select("id, name, number, image, position")
        .order("number");
      if (error) throw error;
      return data;
    },
  });

  // Check if already voted (via localStorage)
  useEffect(() => {
    if (poll) {
      const voted = localStorage.getItem(`motm_voted_${poll.id}`);
      if (voted) setHasVoted(true);
    }
  }, [poll]);

  const voteMutation = useMutation({
    mutationFn: async (playerId: string) => {
      const voterId = localStorage.getItem("motm_voter_id") || crypto.randomUUID();
      localStorage.setItem("motm_voter_id", voterId);

      const { error } = await supabase.from("motm_votes").insert({
        poll_id: poll!.id,
        player_id: playerId,
        voter_ip: voterId,
      } as any);
      if (error) throw error;
      localStorage.setItem(`motm_voted_${poll!.id}`, "true");
    },
    onSuccess: () => {
      setHasVoted(true);
      queryClient.invalidateQueries({ queryKey: ["motm_votes", poll?.id] });
    },
  });

  if (pollLoading) return <Skeleton className="h-64 w-full rounded-xl" />;
  if (!poll) return null;

  const totalVotes = voteCounts?.reduce((sum, v) => sum + v.count, 0) || 0;
  const topVoted = voteCounts?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="premium-card-static overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-5 flex items-center gap-3">
        <Trophy className="w-6 h-6 text-primary-foreground" />
        <div>
          <h3 className="font-display text-lg text-primary-foreground">{t("home.motm")}</h3>
          <p className="text-xs text-primary-foreground/70">
            {poll.fixture.home_team} {poll.fixture.score} {poll.fixture.away_team}
          </p>
        </div>
      </div>

      <div className="p-5">
        {hasVoted || !poll.is_active ? (
          /* Results view */
          <div className="space-y-3">
            {voteCounts?.slice(0, 5).map((vc, i) => {
              const pct = totalVotes > 0 ? Math.round((vc.count / totalVotes) * 100) : 0;
              return (
                <motion.div
                  key={vc.player_id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    {vc.player_image ? (
                      <img src={vc.player_image} alt={vc.player_name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-display text-xs text-muted-foreground">
                        #{vc.player_number}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-display text-sm text-foreground truncate flex items-center gap-1">
                        {i === 0 && <Star className="w-3.5 h-3.5 text-primary" />}
                        {vc.player_name}
                      </span>
                      <span className="text-xs text-muted-foreground ml-2">{pct}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className={`h-full rounded-full ${i === 0 ? "bg-primary" : "bg-primary/40"}`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
            <p className="text-xs text-muted-foreground text-center pt-2">
              {totalVotes} {t("home.votes")} · {hasVoted && <span className="text-primary">{t("home.voted")} <CheckCircle className="w-3 h-3 inline" /></span>}
            </p>
          </div>
        ) : (
          /* Voting view */
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-64 overflow-y-auto">
            {players?.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPlayer(p.id);
                  voteMutation.mutate(p.id);
                }}
                disabled={voteMutation.isPending}
                className={`flex flex-col items-center p-2.5 rounded-xl border transition-all duration-200 ${
                  selectedPlayer === p.id
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                }`}
              >
                <div className="w-10 h-10 rounded-full overflow-hidden bg-muted mb-1.5">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-xs text-muted-foreground">
                      #{p.number}
                    </div>
                  )}
                </div>
                <span className="font-display text-[10px] text-foreground truncate w-full text-center">{p.name.split(" ").pop()}</span>
                <span className="text-[8px] text-muted-foreground">#{p.number}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MOTMPoll;
