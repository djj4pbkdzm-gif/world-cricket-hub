export type LiveMatch = {
  id: string;
  name: string;
  status: string;
  score: string;
};

const base = "https://cricket.sportmonks.com/api/v2.0";

export async function getLiveMatches(): Promise<LiveMatch[]> {
  const token = process.env.SPORTMONKS_API_TOKEN;
  if (!token) return [];

  const response = await fetch(
    `${base}/livescores?api_token=${encodeURIComponent(token)}&include=localteam,visitorteam,scoreboards`,
    { next: { revalidate: 30 } }
  );

  if (!response.ok) {
    throw new Error(`Sportmonks request failed (${response.status})`);
  }

  const payload = await response.json();
  return (payload.data ?? []).map((match: any) => ({
    id: String(match.id),
    name: `${match.localteam?.name ?? "Team"} vs ${match.visitorteam?.name ?? "Team"}`,
    status: match.note ?? match.status ?? "Live",
    score: (match.scoreboards ?? [])
      .map((s: any) => `${s.total ?? 0}/${s.wickets ?? 0}`)
      .join(" · ") || "Score updating"
  }));
}