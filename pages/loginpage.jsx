import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";

const LoginPage = () => {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const hoveredRef = useRef(null);

  useEffect(() => { hoveredRef.current = hovered; }, [hovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      opacity: Math.random() * 0.35 + 0.08,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const h = hoveredRef.current;
      const color = h === "doctor" ? "239,68,68" : h === "patient" ? "56,189,248" : "167,139,250";

      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.opacity})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${color}, ${0.055 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  const activeAccent = hovered === "doctor" ? "#ef4444" : hovered === "patient" ? "#38bdf8" : "#a78bfa";
  const headlineGradient = hovered === "doctor"
    ? "linear-gradient(135deg, #ef4444, #fca5a5)"
    : hovered === "patient"
    ? "linear-gradient(135deg, #38bdf8, #7dd3fc)"
    : "linear-gradient(135deg, #a78bfa, #c4b5fd)";
  const dividerGradient = hovered === "doctor"
    ? "linear-gradient(to bottom, transparent, rgba(239,68,68,0.5), transparent)"
    : hovered === "patient"
    ? "linear-gradient(to bottom, transparent, rgba(56,189,248,0.45), transparent)"
    : "linear-gradient(to bottom, transparent, rgba(167,139,250,0.35), transparent)";
  const bgGlow = hovered === "doctor"
    ? "radial-gradient(ellipse at 30% 55%, rgba(185,28,28,0.22) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(239,68,68,0.07) 0%, transparent 50%)"
    : hovered === "patient"
    ? "radial-gradient(ellipse at 70% 45%, rgba(14,116,144,0.24) 0%, transparent 60%), radial-gradient(ellipse at 25% 20%, rgba(56,189,248,0.08) 0%, transparent 50%)"
    : "radial-gradient(ellipse at 50% 50%, rgba(88,28,135,0.1) 0%, transparent 60%)";
  const gridColor = hovered === "doctor"
    ? "rgba(239,68,68,0.04)"
    : hovered === "patient"
    ? "rgba(56,189,248,0.035)"
    : "rgba(167,139,250,0.025)";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #06060e; }

        .login-root {
          min-height: 100vh; background: #06060e;
          font-family: 'DM Sans', sans-serif;
          position: relative; overflow: hidden;
        }
        .bg-glow { position: fixed; inset: 0; pointer-events: none; z-index: 0; transition: background 0.7s ease; }
        .grid-overlay { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .content {
          position: relative; z-index: 10;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          min-height: 100vh; padding: 7rem 2rem 4rem;
        }

        .eyebrow { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem; animation: fadeUp 0.6s ease both; }
        .eyebrow-line { width: 40px; height: 1px; transition: background 0.55s ease; }
        .eyebrow-text { font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase; font-weight: 500; transition: color 0.55s ease; }

        .headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.8rem, 6vw, 5rem); font-weight: 900; color: #fff;
          text-align: center; line-height: 1.05; letter-spacing: -0.02em; max-width: 680px;
          animation: fadeUp 0.6s 0.1s ease both;
        }
        .headline-em {
          font-style: italic;
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
          transition: background-image 0.55s ease;
        }
        .subtitle {
          margin-top: 1.2rem; color: rgba(255,255,255,0.36);
          font-size: 0.92rem; font-weight: 300; letter-spacing: 0.03em;
          text-align: center; max-width: 400px; line-height: 1.7;
          animation: fadeUp 0.6s 0.2s ease both;
        }
        .divider { width: 1px; height: 44px; margin: 2.25rem 0; transition: background 0.55s ease; animation: fadeUp 0.6s 0.28s ease both; }

        .card-row { display: flex; flex-direction: row; gap: 1.5rem; animation: fadeUp 0.6s 0.34s ease both; }

        .portal-card {
          position: relative; overflow: hidden;
          width: 248px; padding: 2rem 1.75rem;
          border-radius: 18px; cursor: pointer; border: 1px solid transparent;
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .portal-card:hover { transform: translateY(-8px) scale(1.03); }
        .portal-card::before {
          content: ''; position: absolute; inset: 0;
          opacity: 0; transition: opacity 0.35s ease; pointer-events: none;
        }
        .portal-card:hover::before { opacity: 1; }

        /* Doctor — RED */
        .card-doctor { background: linear-gradient(135deg, #1c0a0a 0%, #2d0f0f 100%); border-color: rgba(239,68,68,0.28); box-shadow: 0 4px 30px rgba(239,68,68,0.1), inset 0 1px 0 rgba(255,255,255,0.04); }
        .card-doctor::before { background: linear-gradient(140deg, rgba(239,68,68,0.14) 0%, transparent 55%); }
        .card-doctor:hover { border-color: rgba(239,68,68,0.6); box-shadow: 0 24px 60px rgba(239,68,68,0.32), 0 0 0 1px rgba(239,68,68,0.15), inset 0 1px 0 rgba(255,255,255,0.07); }
        .card-doctor .card-icon-wrap { background: rgba(239,68,68,0.15); }
        .card-doctor .card-badge { background: rgba(239,68,68,0.12); border-color: rgba(239,68,68,0.28); color: #fca5a5; }
        .card-doctor .card-cta { color: #fca5a5; }
        .card-doctor .card-strip { background: linear-gradient(90deg, #ef4444, #f87171 60%, transparent); }

        /* Patient — BLUE */
        .card-patient { background: linear-gradient(135deg, #050f1c 0%, #071828 100%); border-color: rgba(56,189,248,0.22); box-shadow: 0 4px 30px rgba(56,189,248,0.08), inset 0 1px 0 rgba(255,255,255,0.03); }
        .card-patient::before { background: linear-gradient(140deg, rgba(56,189,248,0.1) 0%, transparent 55%); }
        .card-patient:hover { border-color: rgba(56,189,248,0.55); box-shadow: 0 24px 60px rgba(56,189,248,0.26), 0 0 0 1px rgba(56,189,248,0.12), inset 0 1px 0 rgba(255,255,255,0.06); }
        .card-patient .card-icon-wrap { background: rgba(56,189,248,0.12); }
        .card-patient .card-badge { background: rgba(56,189,248,0.1); border-color: rgba(56,189,248,0.24); color: #7dd3fc; }
        .card-patient .card-cta { color: #7dd3fc; }
        .card-patient .card-strip { background: linear-gradient(90deg, #38bdf8, #7dd3fc 60%, transparent); }

        .card-strip { position: absolute; top: 0; left: 0; right: 0; height: 3px; border-radius: 18px 18px 0 0; opacity: 0; transition: opacity 0.35s ease; }
        .portal-card:hover .card-strip { opacity: 1; }

        .card-icon-wrap { width: 46px; height: 46px; border-radius: 13px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.2rem; }
        .card-badge { display: inline-flex; align-items: center; padding: 0.2rem 0.65rem; border-radius: 20px; border: 1px solid; font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 500; margin-bottom: 0.6rem; }
        .card-title { font-family: 'Playfair Display', serif; font-size: 1.4rem; font-weight: 700; color: #fff; margin-bottom: 0.5rem; letter-spacing: -0.01em; }
        .card-desc { font-size: 0.78rem; color: rgba(255,255,255,0.32); line-height: 1.65; font-weight: 300; margin-bottom: 1.5rem; }
        .card-cta { display: flex; align-items: center; gap: 0.5rem; font-size: 0.73rem; font-weight: 500; letter-spacing: 0.09em; text-transform: uppercase; transition: gap 0.22s ease; }
        .portal-card:hover .card-cta { gap: 0.9rem; }

        .info-strip { margin-top: 3.25rem; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.65rem; max-width: 500px; width: 100%; animation: fadeUp 0.6s 0.44s ease both; }
        .info-item { display: flex; align-items: flex-start; gap: 0.7rem; padding: 0.85rem 1rem; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.045); border-radius: 10px; transition: border-color 0.45s ease; }
        .info-dot { width: 5px; height: 5px; border-radius: 50%; margin-top: 0.33rem; flex-shrink: 0; transition: background 0.45s ease; }
        .info-text { font-size: 0.74rem; color: rgba(255,255,255,0.28); line-height: 1.55; font-weight: 300; }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 540px) {
          .card-row { flex-direction: column; align-items: center; }
          .portal-card { width: 100%; max-width: 310px; }
          .info-strip { grid-template-columns: 1fr; }
        }
      `}</style>
  <Navbar />
      <div className="login-root">
        <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none" }} />
        <div className="bg-glow" style={{ background: bgGlow }} />
        <div className="grid-overlay" style={{
          backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />

      

        <div className="content">
          <div className="eyebrow">
            <div className="eyebrow-line" style={{ background: `linear-gradient(90deg, transparent, ${activeAccent})` }} />
            <span className="eyebrow-text" style={{ color: activeAccent }}>Secure Medical Platform</span>
            <div className="eyebrow-line" style={{ background: `linear-gradient(90deg, ${activeAccent}, transparent)` }} />
          </div>

          <h1 className="headline">
            Your Health,{" "}
            <span className="headline-em" style={{ backgroundImage: headlineGradient }}>
              Expertly
            </span>
            {" "}Connected
          </h1>

          <p className="subtitle">
            Join a trusted network of verified doctors and patients. Get the care you need, when you need it.
          </p>

          <div className="divider" style={{ background: dividerGradient }} />

          <div className="card-row">
            {/* Doctor Card */}
            <div
              className="portal-card card-doctor"
              onClick={() => navigate("/doctor-signup")}
              onMouseEnter={() => setHovered("doctor")}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="card-strip" />
              <div className="card-icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2">
                  <path d="M12 14c-4.418 0-8 1.79-8 4v2h16v-2c0-2.21-3.582-4-8-4z" />
                  <circle cx="12" cy="8" r="4" />
                  <line x1="16" y1="3" x2="16" y2="7" strokeLinecap="round" />
                  <line x1="14" y1="5" x2="18" y2="5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="card-badge">Medical Professional</div>
              <div className="card-title">Doctor Signup</div>
              <div className="card-desc">Join as a verified physician and offer expert consultations to patients.</div>
              <div className="card-cta">
                Get started
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Patient Card */}
            <div
              className="portal-card card-patient"
              onClick={() => navigate("/patient-signup")}
              onMouseEnter={() => setHovered("patient")}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="card-strip" />
              <div className="card-icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
                </svg>
              </div>
              <div className="card-badge">Patient</div>
              <div className="card-title">Patient Signup</div>
              <div className="card-desc">Register and connect with licensed doctors for personalized guidance.</div>
              <div className="card-cta">
                Get started
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          <div className="info-strip">
            {[
              { text: "Doctors provide verified medical consultations", type: "doctor" },
              { text: "Patients receive safe, guided healthcare support", type: "patient" },
              { text: "AI suggestions are informational only", type: null },
              { text: "Always consult a licensed doctor for diagnosis", type: null },
            ].map(({ text, type }, i) => (
              <div className="info-item" key={i} style={{
                borderColor:
                  hovered === "doctor" && type === "doctor" ? "rgba(239,68,68,0.28)" :
                  hovered === "patient" && type === "patient" ? "rgba(56,189,248,0.24)" :
                  "rgba(255,255,255,0.045)",
              }}>
                <div className="info-dot" style={{
                  background: type === "doctor" ? "#ef4444" : type === "patient" ? "#38bdf8" : "rgba(255,255,255,0.22)",
                }} />
                <span className="info-text">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
