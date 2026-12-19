import LiveMatches from "@/components/LiveMatches";

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/">🏏 World Cricket Hub</a>
        <nav><a href="#live">Live</a><a href="#coverage">Coverage</a><a href="#about">About</a></nav>
      </header>
      <section className="hero">
        <p className="eyebrow">THE GAME. EVERYWHERE.</p>
        <h1>Every match.<br/><em>One cricket hub.</em></h1>
        <p>Follow the global game with live match updates, fixtures and cricket coverage.</p>
        <a className="cta" href="#live">Explore live cricket</a>
      </section>
      <section className="section" id="live">
        <div className="section-head"><div><p className="eyebrow">MATCH CENTRE</p><h2>Live cricket</h2></div><span className="live-pill">● LIVE FEED</span></div>
        <LiveMatches />
      </section>
      <section className="section coverage" id="coverage">
        <p className="eyebrow">WORLDWIDE COVERAGE</p><h2>Cricket without borders.</h2>
        <div className="tiles"><div>International cricket</div><div>Domestic competitions</div><div>Franchise leagues</div><div>Women’s cricket</div></div>
      </section>
      <footer id="about">© {new Date().getFullYear()} World Cricket Hub. Cricket brings us together.</footer>
    </main>
  );
}