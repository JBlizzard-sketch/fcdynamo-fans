import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import type { FixtureRow } from "@/hooks/use-supabase-data";

interface Props {
  fixtures: FixtureRow[];
}

export const PlayerSeasonProgress = ({ fixtures }: Props) => {
  // Build cumulative form data from completed fixtures
  const completed = fixtures
    .filter(f => f.score && (f.home_team === "FC Dynamo" || f.away_team === "FC Dynamo"))
    .sort((a, b) => a.date.localeCompare(b.date));

  let totalPoints = 0;
  let totalGoalsFor = 0;
  let totalGoalsAgainst = 0;

  const data = completed.map((match, i) => {
    const isDynamoHome = match.home_team === "FC Dynamo";
    const parts = (match.score || "0-0").split("-").map(s => parseInt(s.trim()));
    const gf = isDynamoHome ? parts[0] : parts[1];
    const ga = isDynamoHome ? parts[1] : parts[0];
    const pts = gf > ga ? 3 : gf === ga ? 1 : 0;

    totalPoints += pts;
    totalGoalsFor += gf;
    totalGoalsAgainst += ga;

    return {
      match: `M${i + 1}`,
      date: match.date,
      opponent: isDynamoHome ? match.away_team : match.home_team,
      points: totalPoints,
      goalsFor: totalGoalsFor,
      goalsAgainst: totalGoalsAgainst,
      gd: totalGoalsFor - totalGoalsAgainst,
    };
  });

  if (data.length === 0) return null;

  return (
    <div className="w-full h-[220px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="pointsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="hsl(var(--border))" strokeOpacity={0.3} strokeDasharray="3 3" />
          <XAxis dataKey="match" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 9 }} />
          <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 9 }} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(value: number, name: string) => [value, name === "points" ? "Points" : name === "goalsFor" ? "Goals For" : "Goals Against"]}
            labelFormatter={(label: string, payload: any) => payload?.[0]?.payload?.opponent ? `vs ${payload[0].payload.opponent}` : label}
          />
          <Area type="monotone" dataKey="points" stroke="hsl(var(--primary))" fill="url(#pointsGrad)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
