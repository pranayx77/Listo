import { useEffect, useRef, useState } from "react";

const LISTING = `#L0
[ BGMI GLACIER M416 ACCOUNT ]

➖ 76/300 Mythic Fashion

🎽 Mysterious Girl
🎽 Pirate Royal

Upgradable
🔫 Glacier M416 (Lv. 4)
🔫 Marine Evolution UMP45 (Lv. 3)
🔫 Atomic Trigger S12K (Lv. 1)

⛔ Account Level 78+
⛔ Elite Collector Level 18+
⛔ Season Rating: 4471+
⛔ Achievement Points: 6830+

🎒 Angelic Conquest Helmet
🎒 Dragon Emblem Backpack

🚘 Heart of Jade Hoverboard`;

const STATS = [
  "🔥 1,240+ LISTINGS GENERATED",
  "⚡ AVG. RESPONSE: 3 SECONDS",
  "📱 MULTI-PHOTO SUPPORT",
  "✅ 100% FREE",
  "🎯 AUTO INVENTORY SCAN",
  "🤖 AI-POWERED",
  "⭐ FASTEST BOT IN THE GAME",
];

const FEATURES = [
  { icon: "🖼️", title: "MULTI-PHOTO SUPPORT", desc: "Send up to 6 screenshots at once, get one combined listing", yellow: true },
  { icon: "⚡", title: "INSTANT OUTPUT", desc: "Listing generated in under 3 seconds, ready to post anywhere", yellow: false },
  { icon: "🔍", title: "FULL INVENTORY SCAN", desc: "Gun skins, outfits, vehicles, helmets — all extracted automatically", yellow: true },
  { icon: "🎁", title: "ALWAYS FREE", desc: "Open to all users, no sign up, no whitelist, no limits", yellow: false },
  { icon: "🤖", title: "AI-POWERED", desc: "Smart vision AI reads every pixel of your screenshot", yellow: false },
  { icon: "📋", title: "CLEAN FORMAT", desc: "Perfectly structured listing, auto-generated in seconds", yellow: true },
];

const STEPS = [
  { num: "01", icon: "📸", title: "SEND SCREENSHOT", desc: "Open Listo on Telegram and send your BGMI account screenshot" },
  { num: "02", icon: "⚡", title: "AUTO ANALYSIS", desc: "Our AI scans every visible stat, skin, and item in seconds" },
  { num: "03", icon: "✅", title: "LISTING READY", desc: "A perfectly formatted listing is sent back instantly" },
];

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (idx < text.length) {
      const t = setTimeout(() => { setDisplayed(text.slice(0, idx + 1)); setIdx(i => i + 1); }, 14);
      return () => clearTimeout(t);
    }
  }, [idx, text]);
  return <>{displayed}</>;
}

function PhoneMockup() {
  const [phase, setPhase] = useState<"idle" | "uploading" | "analyzing" | "done">("idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const cycle = () => {
      setPhase("idle");
      setProgress(0);
      setTimeout(() => setPhase("uploading"), 1200);
      setTimeout(() => {
        let p = 0;
        const iv = setInterval(() => { p += 4; setProgress(p); if (p >= 100) clearInterval(iv); }, 60);
      }, 1400);
      setTimeout(() => setPhase("analyzing"), 3200);
      setTimeout(() => setPhase("done"), 5200);
      setTimeout(cycle, 9000);
    };
    const t = setTimeout(cycle, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ width: 265, flexShrink: 0 }}>
      <div
        className="neo-card"
        style={{ width: 265, height: 530, background: "#111", padding: 12, position: "relative", animation: "float 4s ease-in-out infinite" }}
      >
        {/* Notch */}
        <div style={{ position: "absolute", top: 20, left: "50%", transform: "translateX(-50%)", width: 60, height: 6, background: "#333", zIndex: 10, borderRadius: 3 }} />
        <div style={{ width: "100%", height: "100%", background: "#FFFDF0", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Status bar */}
          <div style={{ background: "#FFE500", padding: "6px 12px", fontSize: "0.62rem", fontWeight: 900, display: "flex", justifyContent: "space-between", borderBottom: "2px solid #000", fontFamily: "Space Grotesk, sans-serif" }}>
            <span>9:41</span><span>📶 🔋</span>
          </div>
          {/* Chat header */}
          <div style={{ background: "#000", color: "#FFE500", padding: "8px 12px", fontSize: "0.72rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 26, height: 26, background: "#FFE500", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "0.8rem", border: "2px solid #FFE500" }}>L</div>
            <div>
              <div>ListoAIbot</div>
              <div style={{ fontSize: "0.52rem", fontWeight: 400, opacity: 0.7 }}>● online</div>
            </div>
          </div>
          {/* Chat body */}
          <div style={{
            flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 8, overflowY: "hidden",
            background: "repeating-linear-gradient(45deg,#FFFDF0,#FFFDF0 10px,#f5f3e0 10px,#f5f3e0 11px)"
          }}>
            <div style={{ background: "#fff", border: "2px solid #000", padding: "6px 8px", fontSize: "0.62rem", maxWidth: "85%", alignSelf: "flex-start" }}>
              👋 Send me your BGMI screenshot!
            </div>

            {/* Screenshot bubble */}
            <div style={{
              alignSelf: "flex-end", background: "#fff", border: "2px solid #000", padding: 5, width: "85%",
              transition: "all 0.4s ease",
              opacity: phase === "idle" ? 0 : 1,
              transform: phase === "idle" ? "translateY(12px)" : "translateY(0)",
            }}>
              <div style={{
                height: 100, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.65rem", fontWeight: 900, position: "relative", overflow: "hidden",
                background: "linear-gradient(135deg,#FF6B6B,#FFE66D,#4ECDC4)",
              }}>
                <span style={{ background: "rgba(0,0,0,0.55)", color: "#FFE500", padding: "2px 6px", fontSize: "0.55rem", position: "absolute", top: 6, left: 6 }}>BGMI</span>
                SCREENSHOT
                <span style={{ background: "rgba(0,0,0,0.55)", color: "#fff", padding: "2px 6px", fontSize: "0.55rem", position: "absolute", bottom: 6, right: 6 }}>LVL 78</span>
              </div>
              <div style={{ marginTop: 5, height: 4, background: "#eee", border: "1px solid #000", overflow: "hidden" }}>
                <div style={{ height: "100%", background: "#00D97E", width: `${progress}%`, transition: "width 0.15s linear" }} />
              </div>
            </div>

            {/* Analyzing bubble */}
            {(phase === "analyzing" || phase === "done") && (
              <div style={{ background: "#fff", border: "2px solid #000", padding: "6px 8px", fontSize: "0.62rem", maxWidth: "85%", alignSelf: "flex-start" }}>
                {phase === "analyzing" ? <span>⚡ Analyzing your account...</span> : null}
              </div>
            )}

            {/* Typing dots */}
            {phase === "analyzing" && (
              <div style={{ display: "flex", gap: 4, alignSelf: "flex-start", background: "#fff", border: "2px solid #000", padding: "8px 10px" }}>
                {[0, 160, 320].map(d => (
                  <span key={d} style={{ width: 5, height: 5, background: "#000", display: "block", borderRadius: "50%", animation: `typing 1.2s ${d}ms infinite ease-in-out` }} />
                ))}
              </div>
            )}

            {/* Done */}
            {phase === "done" && (
              <div style={{ background: "#FFE500", border: "2px solid #000", padding: "6px 8px", fontSize: "0.6rem", maxWidth: "90%", alignSelf: "flex-start", lineHeight: 1.5 }}>
                ✅ Listing ready!<br />
                <span style={{ fontWeight: 700 }}>#L0 [BGMI GLACIER M416 ACCOUNT]...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [counterVal, setCounterVal] = useState({ listings: 0, seconds: 0, users: 0 });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check for saved user preference or system preference
    if (typeof window !== 'undefined') {
      const savedPreference = localStorage.getItem('listo-theme');
      if (savedPreference) {
        return savedPreference === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animated counters
  useEffect(() => {
    const targets = { listings: 1240, seconds: 3, users: 800 };
    const duration = 2000;
    const steps = 60;
    let step = 0;
    const iv = setInterval(() => {
      step++;
      const p = step / steps;
      setCounterVal({
        listings: Math.round(targets.listings * p),
        seconds: Math.min(targets.seconds, Math.round(targets.seconds * p * 3) / 3),
        users: Math.round(targets.users * p),
      });
      if (step >= steps) clearInterval(iv);
    }, duration / steps);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className={isDarkMode ? "dark" : ""} style={{ fontFamily: "'Inter', sans-serif", background: "#FFFDF0", color: "#000", overflowX: "hidden" }}>
      <style>{`
        :root {
          --yellow: #FFE500;
          --green: #00D97E;
          --bg: #FFFDF0;
          --bw: 3px;
          --off: 6px;
        }
        :root.dark {
          --yellow: #FFE500;
          --green: #00D97E;
          --bg: #111;
          --bw: 3px;
          --off: 6px;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        h1,h2,h3,h4 { font-family: 'Space Grotesk', sans-serif; font-weight: 900; }
        a { color: inherit; text-decoration: none; }
        .neo-btn {
          border: var(--bw) solid #000;
          box-shadow: var(--off) var(--off) 0 #000;
          transition: all 0.13s ease;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-weight: 700;
          font-family: 'Inter', sans-serif;
        }
        .neo-btn:hover { transform: translate(3px,3px); box-shadow: 3px 3px 0 #000; }
        .neo-btn:active { transform: translate(6px,6px); box-shadow: 0 0 0 #000; }
        .neo-card {
          border: var(--bw) solid #000;
          box-shadow: var(--off) var(--off) 0 #000;
        }
        .neo-card-hover { transition: all 0.3s ease; }
        .neo-card-hover:hover {
          transform: translate(-3px,-3px);
          box-shadow: calc(var(--off) + 3px) calc(var(--off) + 3px) 0 #000;
        }
        .section-pad { padding: 4rem 1.5rem; }
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes blink {
          0%,49% { opacity: 1; } 50%,100% { opacity: 0; }
        }
        @keyframes pulse-scale {
          0%,100% { transform: scale(1); } 50% { transform: scale(1.04); }
        }
        @keyframes glow-yellow {
          0%,100% { box-shadow: 6px 6px 0 #000; }
          50% { box-shadow: 6px 6px 0 #000, 0 0 28px #FFE500; }
        }
        @keyframes bounce-in {
          0% { opacity:0; transform: scale(0.3) translateY(20px); }
          60% { transform: scale(1.08); }
          100% { opacity:1; transform: scale(1) translateY(0); }
        }
        @keyframes typing {
          0%,60%,100% { transform: translateY(0); opacity: 0.3; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes wiggle {
          0%,100% { transform: rotate(0deg); }
          25% { transform: rotate(-3deg); }
          75% { transform: rotate(3deg); }
        }
        .badge-bounce { animation: bounce-in 0.6s ease 0.8s both; }
        .cta-glow { animation: glow-yellow 2.5s ease-in-out infinite; }
        .float-btn { animation: bounce-in 0.6s ease 1.5s both; }
        .logo-icon { display: inline-block; animation: wiggle 3s ease-in-out infinite; }
        @media (max-width: 768px) {
          .section-pad { padding: 2.5rem 1rem; }
          :root { --off: 4px; --bw: 2px; }
          .hide-mobile { display: none !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
        .terminal-scroll::-webkit-scrollbar { width: 4px; }
        .terminal-scroll::-webkit-scrollbar-track { background: #f0eed8; }
        .terminal-scroll::-webkit-scrollbar-thumb { background: #000; }
      `}</style>

      {/* ─── TICKER BAR ─── */}
      <div style={{ background: "#000", height: 36, display: "flex", alignItems: "center", overflow: "hidden", borderBottom: "3px solid #000" }}>
        <div style={{ display: "flex", color: "#FFE500", fontWeight: 700, whiteSpace: "nowrap", fontSize: "0.82rem", animation: "scroll-left 22s linear infinite" }}>
          {[...STATS, ...STATS].map((s, i) => (
            <span key={i} style={{ padding: "0 2rem" }}>{s}</span>
          ))}
        </div>
      </div>

      {/* ─── NAVBAR ─── */}
      <nav style={{
        position: "sticky", top: 0, background: "#FFFDF0",
        borderBottom: "3px solid #000",
        boxShadow: scrolled ? "0 4px 0 #000" : "none",
        padding: "0.85rem 1.5rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        zIndex: 1000, transition: "box-shadow 0.3s ease",
      }}>
        <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: "1.25rem", letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: 6 }}>
          <span className="logo-icon">⚡</span> LISTO
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div className="hide-mobile" style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", fontWeight: 600 }}>
            {[["#how-it-works", "HOW IT WORKS"], ["#features", "FEATURES"], ["#sample-output", "EXAMPLE"]].map(([href, label]) => (
              <a key={href} href={href}
                style={{ opacity: 0.65, transition: "opacity 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.opacity = "1")}
                onMouseOut={e => (e.currentTarget.style.opacity = "0.65")}
              >{label}</a>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label="Toggle dark/light mode"
              style={{
                background: isDarkMode ? "#FFFDF0" : "#000",
                color: isDarkMode ? "#000" : "#FFE500",
                border: "2px solid #000",
                boxShadow: isDarkMode ? "3px 3px 0 #000" : "3px 3px 0 #FFE500",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "1rem",
                transition: "all 0.2s ease"
              }}
            >
              {isDarkMode ? "☀️" : "🌙"}
            </button>
            <a
              href="https://t.me/ListoAIbot"
              target="_blank"
              className="neo-btn"
              style={{ background: "#FFE500", padding: "0.55rem 1.1rem", fontSize: "0.85rem" }}
            >
              ✈️ Open Bot
            </a>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section style={{ maxWidth: 1300, margin: "0 auto", padding: "4rem 1.5rem", display: "flex", flexWrap: "wrap", gap: "3rem", alignItems: "center" }}>
        {/* Left */}
        <div style={{ flex: "1 1 400px" }}>
          <div className="badge-bounce" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#000", color: "#FFE500", padding: "0.35rem 0.9rem", fontSize: "0.78rem", fontWeight: 700, marginBottom: "1.5rem" }}>
            <span style={{ width: 8, height: 8, background: "#00D97E", display: "inline-block", borderRadius: "50%", animation: "pulse-scale 1.5s infinite" }} />
            LIVE · BOT ONLINE
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 7vw, 4.2rem)", lineHeight: 1.04, marginBottom: "1.2rem", letterSpacing: "-0.03em", whiteSpace: "pre-line" }}>
            {"BGMI ACCOUNT\n"}
            <span style={{ background: "#FFE500", padding: "0.05em 0.25em", display: "inline-block", animation: "pulse-scale 2.5s ease-in-out infinite" }}>LISTING.</span>
            {"\nAUTOMATED."}
          </h1>
          <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)", color: "#333", marginBottom: "2rem", lineHeight: 1.7 }}>
            Send a screenshot. Get a <strong>ready-to-post listing</strong> in under 3 seconds.<br />
            No sign-up. No hassle. Just instant results.
          </p>

          {/* Stat pills */}
          <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            {[
              { val: `${counterVal.listings}+`, label: "Listings" },
              { val: `${counterVal.seconds}s`, label: "Avg Speed" },
              { val: `${counterVal.users}+`, label: "Users" },
            ].map(s => (
              <div key={s.label} className="neo-card" style={{ background: "#fff", padding: "0.6rem 1rem", textAlign: "center", minWidth: 90 }}>
                <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: "1.4rem" }}>{s.val}</div>
                <div style={{ fontSize: "0.7rem", fontWeight: 600, opacity: 0.6, textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="https://t.me/ListoAIbot" target="_blank"
              className="neo-btn cta-glow"
              style={{ background: "#FFE500", padding: "1rem 1.8rem", fontSize: "1rem" }}>
              ✈️ USE LISTO →
            </a>
            <a href="#sample-output"
              className="neo-btn"
              style={{ background: "#FFFDF0", padding: "1rem 1.8rem", fontSize: "1rem" }}>
              VIEW EXAMPLE ↓
            </a>
          </div>
        </div>

        {/* Terminal */}
        <div style={{ flex: "1 1 360px", minWidth: 280 }}>
          <div
            className="neo-card"
            style={{ background: "#FFFDF0", padding: "1rem", position: "relative", transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translate(-3px,-3px)"; el.style.boxShadow = "9px 9px 0 #000"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = "6px 6px 0 #000"; }}
          >
            <div style={{ background: "#FFE500", padding: "0.45rem 0.8rem", margin: "-1rem -1rem 1rem", borderBottom: "3px solid #000", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: "0.82rem", textTransform: "uppercase" }}>OUTPUT.TXT</span>
              <div style={{ display: "flex", gap: 5 }}>
                {["#FF5F57", "#FFBD2E", "#28C940"].map(c => (
                  <span key={c} style={{ width: 11, height: 11, background: c, display: "inline-block", borderRadius: "50%", border: "1.5px solid rgba(0,0,0,0.3)" }} />
                ))}
              </div>
            </div>
            <div className="terminal-scroll" style={{ fontFamily: "Courier New, monospace", fontSize: "0.82rem", lineHeight: 1.75, whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: 380, overflowY: "auto" }}>
              <TypewriterText text={LISTING} />
              <span style={{ animation: "blink 1s infinite" }}>▊</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="section-pad" style={{ background: "#000" }}>
        <AnimatedSection>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,5vw,2.5rem)", color: "#FFE500", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            HOW IT WORKS
          </h2>
          <p style={{ textAlign: "center", color: "#888", marginBottom: "3rem", fontSize: "1rem" }}>Three steps. That's it.</p>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: "1.5rem", maxWidth: 1100, margin: "0 auto" }}>
          {STEPS.map((s, i) => (
            <AnimatedSection key={s.num} delay={i * 100}>
              <div
                className="neo-card neo-card-hover"
                style={{ background: "#FFFDF0", padding: "2rem 1.5rem", position: "relative", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#FFE500"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#FFFDF0"; }}
              >
                <div style={{ position: "absolute", top: -10, right: 14, fontSize: "4.5rem", fontWeight: 900, color: "rgba(0,0,0,0.07)", fontFamily: "Space Grotesk, sans-serif", lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: "2.2rem", marginBottom: "0.8rem", display: "inline-block", animation: `float ${3 + i * 0.4}s ease-in-out infinite` }}>{s.icon}</div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "0.6rem", textTransform: "uppercase" }}>{s.title}</h3>
                <p style={{ color: "#444", lineHeight: 1.6, fontSize: "0.95rem" }}>{s.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="section-pad">
        <AnimatedSection>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,5vw,2.5rem)", textTransform: "uppercase", marginBottom: "0.5rem" }}>WHAT YOU GET</h2>
          <p style={{ textAlign: "center", color: "#555", marginBottom: "3rem" }}>Everything packed into one simple bot.</p>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: "1.5rem", maxWidth: 1200, margin: "0 auto" }}>
          {FEATURES.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 80}>
              <div
                className="neo-card neo-card-hover"
                style={{ background: f.yellow ? "#FFE500" : "#FFFDF0", padding: "1.8rem 1.5rem", height: "100%" }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.8rem" }}>{f.icon}</div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "0.6rem", textTransform: "uppercase", letterSpacing: "0.01em" }}>{f.title}</h3>
                <p style={{ color: "#444", fontSize: "0.92rem", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ─── SAMPLE OUTPUT ─── */}
      <section id="sample-output" className="section-pad" style={{ background: "#f5f3e0" }}>
        <AnimatedSection>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,5vw,2.5rem)", textTransform: "uppercase", marginBottom: "0.5rem" }}>SAMPLE OUTPUT</h2>
          <p style={{ textAlign: "center", color: "#555", marginBottom: "3rem" }}>See exactly what Listo generates.</p>
        </AnimatedSection>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem", alignItems: "center", justifyContent: "center", maxWidth: 1100, margin: "0 auto" }}>
          {/* Phone */}
          <AnimatedSection delay={100}>
            <PhoneMockup />
          </AnimatedSection>

          {/* Arrow */}
          <div className="hide-mobile" style={{ fontSize: "2.5rem", opacity: 0.25 }}>→</div>

          {/* Output box */}
          <AnimatedSection delay={200}>
            <div className="neo-card" style={{ background: "#FFFDF0", padding: "1.2rem", flex: "1 1 320px", minWidth: 280, maxWidth: 460 }}>
              <div style={{
                background: "#FFE500", padding: "0.45rem 0.8rem", margin: "-1.2rem -1.2rem 1rem",
                borderBottom: "3px solid #000", display: "flex", justifyContent: "space-between", alignItems: "center",
                fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: "0.82rem", textTransform: "uppercase",
              }}>
                <span>OUTPUT</span>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={{ width: 9, height: 9, background: "#00D97E", display: "inline-block", borderRadius: "50%", animation: "pulse-scale 1.5s infinite" }} />
                  <span style={{ fontSize: "0.7rem" }}>LIVE</span>
                </div>
              </div>
              <div className="terminal-scroll" style={{ fontFamily: "Courier New, monospace", fontSize: "0.82rem", lineHeight: 1.8, whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: 420, overflowY: "auto" }}>
                {LISTING}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="section-pad" style={{ background: "#FFE500", borderTop: "3px solid #000", borderBottom: "3px solid #000", textAlign: "center", position: "relative", overflow: "hidden" }}>
        {/* Background watermark */}
        <div style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          opacity: 0.05, fontSize: "7rem", fontFamily: "Space Grotesk,sans-serif", fontWeight: 900,
          pointerEvents: "none", userSelect: "none", whiteSpace: "nowrap", overflow: "hidden",
        }}>
          LISTO LISTO LISTO
        </div>
        <AnimatedSection>
          <div style={{ position: "relative" }}>
            <div style={{ display: "inline-block", background: "#000", color: "#FFE500", padding: "0.3rem 0.9rem", fontSize: "0.78rem", fontWeight: 700, marginBottom: "1.5rem", letterSpacing: "0.05em" }}>
              ★ GET YOUR LISTING NOW ★
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem,5vw,3rem)", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
              FROM SCREENSHOT<br />TO LISTING IN SECONDS.
            </h2>
            <p style={{ fontSize: "clamp(1rem,2.5vw,1.2rem)", marginBottom: "2.5rem", maxWidth: 480, margin: "0 auto 2.5rem" }}>
              Open Listo on Telegram, send your screenshot, and get a perfectly formatted listing instantly.
            </p>
            <a
              href="https://t.me/ListoAIbot"
              target="_blank"
              className="neo-btn cta-glow"
              style={{ background: "#000", color: "#FFE500", padding: "1.1rem 2.4rem", fontSize: "1.05rem" }}
            >
              ✈️ OPEN LISTO ON TELEGRAM →
            </a>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "#000", color: "#FFFDF0", padding: "2rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", fontSize: "0.88rem" }}>
        <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 700 }}>
          ⚡ LISTO
          <div style={{ fontWeight: 400, opacity: 0.45, fontSize: "0.75rem", marginTop: 4 }}>© 2026 · AI-Powered BGMI Listing Bot</div>
        </div>
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <a href="https://t.me/ListoAIbot" target="_blank" style={{ color: "#FFE500", fontWeight: 600 }}>@ListoAIbot</a>
        </div>
      </footer>

      {/* ─── FLOATING BTN ─── */}
      <a
        href="https://t.me/ListoAIbot"
        target="_blank"
        className="neo-btn float-btn"
        style={{ position: "fixed", bottom: 20, right: 20, background: "#FFE500", padding: "0.85rem 1.3rem", fontSize: "0.85rem", zIndex: 999 }}
      >
        ✈️ USE LISTO
      </a>
    </div>
  );
}
