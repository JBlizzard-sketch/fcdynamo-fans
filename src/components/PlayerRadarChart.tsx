import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import type { PlayerRow } from "@/hooks/use-supabase-data";

interface Props {
  player: PlayerRow;
  maxValues?: { goals: number; assists: number; appearances: number; cleanSheets: number };
}

export const PlayerRadarChart = ({ player, maxValues }: Props) => {
  const max = maxValues || { goals: 20, assists: 15, appearances: 30, cleanSheets: 15 };

  const data = [
    { stat: "Goals", value: Math.min(((player.goals ?? 0) / max.goals) * 100, 100), raw: player.goals ?? 0 },
    { stat: "Assists", value: Math.min(((player.assists ?? 0) / max.assists) * 100, 100), raw: player.assists ?? 0 },
    { stat: "Apps", value: Math.min(((player.appearances ?? 0) / max.appearances) * 100, 100), raw: player.appearances ?? 0 },
    { stat: "Clean Sheets", value: Math.min(((player.clean_sheets ?? 0) / max.cleanSheets) * 100, 100), raw: player.clean_sheets ?? 0 },
  ];

  // Add position-specific emphasis
  if (player.position === "Goalkeeper" || player.position === "Defender") {
    data.push({ stat: "Defensive", value: Math.min(((player.clean_sheets ?? 0) / max.cleanSheets) * 120, 100), raw: player.clean_sheets ?? 0 });
    data.push({ stat: "Presence", value: Math.min(((player.appearances ?? 0) / max.appearances) * 110, 100), raw: player.appearances ?? 0 });
  } else {
    data.push({ stat: "Goal Threat", value: Math.min((((player.goals ?? 0) + (player.assists ?? 0)) / (max.goals + max.assists)) * 150, 100), raw: (player.goals ?? 0) + (player.assists ?? 0) });
    data.push({ stat: "Creativity", value: Math.min(((player.assists ?? 0) / max.assists) * 130, 100), raw: player.assists ?? 0 });
  }

  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="hsl(var(--border))" strokeOpacity={0.5} />
          <PolarAngleAxis
            dataKey="stat"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "Oswald, sans-serif" }}
          />
          <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
          <Radar
            name={player.name}
            dataKey="value"
            stroke="hsl(var(--primary))"
            fill="hsl(var(--primary))"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
