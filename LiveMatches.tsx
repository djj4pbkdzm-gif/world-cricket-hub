 "use client";

import { useEffect, useState } from "react";

type Match = { id: string; name: string; status: string; score: string };
export default function LiveMatches() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/live");
        const data = await res.json();
        if (active) {
          setMatches(data.matches ?? []);
          setConfigured(Boolean(data.configured));
        }
      } catch { /* keep the empty state visible */ }
    }
    load();
    const timer = setInterval(load, 30000);
    return () => { active = false; clearInterval(timer); };
  }, []);

  if (!configured) return <p className="notice">Live scores will appear after the Sportmonks API key is configured.</p>;
  if (!matches.length) return <p className="notice">No live matches are currently available from the connected feed.</p>;

  return <div className="matches">{matches.map(m => (
    <article className="match" key={m.id}>
      <div><strong>{m.name}</strong><span>{m.status}</span></div>
      <b>{m.score}</b>
    </article>
  ))}</div>;
}