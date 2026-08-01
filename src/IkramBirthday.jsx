import { useState, useEffect, useMemo } from "react";
import { Sparkles, Heart, Gift, PartyPopper, Star } from "lucide-react";

const MESSAGES = [
  "إكرام... 21 وراكي باقا كيما عرفتك الفنون أو زينة 😍",
  "من 5 سنين ونحنا صاحبات، كل نهار كنشكر ربي انو عندي صحبة بحالكي.",
  "نشاء الله هاد العاميكون عامر بالفرحة او الصحة في كل شي ليبغيتيه.",
  "بغيتك تعرفي بلي أنا ديما معاك، فالفرحة وفاللحظات الصعيبة.",
  " كل عام او نتي بخير أو ديما فرحانة أو تحققي اي حاجة كتمنايها💛",
];

function useParticles(count, seedOffset = 0) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i + seedOffset,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 8 + Math.random() * 10,
        size: 4 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 120,
        kind: Math.random() > 0.55 ? "spark" : "petal",
      })),
    [count, seedOffset]
  );
}

function BurstParticles({ triggerKey }) {
  const burst = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        angle: (i / 60) * 360 + Math.random() * 10,
        distance: 100 + Math.random() * 190,
        size: i % 3 === 0 ? 9 + Math.random() * 6 : 4 + Math.random() * 7,
        delay: Math.random() * 0.18,
        spin: Math.random() * 720 - 360,
        shape: i % 3 === 0 ? "star" : "circle",
        hue: ["#E8B4A0", "#D4AF37", "#FF87B2", "#F7ECE0"][i % 4],
      })),
    [triggerKey]
  );
  if (triggerKey === 0) return null;
  return (
    <div className="burst-wrap" aria-hidden="true">
      {burst.map((p) => (
        <span
          key={p.id + "-" + triggerKey}
          className={`burst-dot ${p.shape === "star" ? "star" : ""}`}
          style={{
            "--angle": p.angle + "deg",
            "--dist": p.distance + "px",
            "--spin": p.spin + "deg",
            width: p.size,
            height: p.size,
            background: p.hue,
            animationDelay: p.delay + "s",
          }}
        />
      ))}
    </div>
  );
}

export default function IkramBirthday() {
  const [opened, setOpened] = useState(false);
  const [blown, setBlown] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const ambient = useParticles(26, 0);
  const orbitSparks = useMemo(
    () => [0, 60, 120, 180, 240, 300].map((angle, i) => ({
      angle,
      color: ["#d4af37", "#e8b4a0", "#d4af37", "#ff87b2", "#d4af37", "#e8b4a0"][i],
      delay: i * 0.25,
    })),
    []
  );

  useEffect(() => {
    if (!opened) return;
    document.title = "كل عام ونتي بخير، إكرام 🎂";
  }, [opened]);

  const handleBlow = () => {
    if (blown) return;
    setBlown(true);
    setBurstKey((k) => k + 1);
  };

  return (
    <div className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,600&family=Dancing+Script:wght@600;700&family=Poppins:wght@300;400;500;600&family=Tajawal:wght@400;500;700&display=swap');

        * { box-sizing: border-box; }

        .page {
          --bg-deep: #170a1d;
          --bg-mid: #2a1230;
          --bg-vign: #0d0611;
          --rose-gold: #e8b4a0;
          --gold: #d4af37;
          --cream: #f7ece0;
          --pink: #ff87b2;
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow: hidden;
          background:
            radial-gradient(ellipse 80% 60% at 50% -10%, #3a1740 0%, transparent 60%),
            radial-gradient(ellipse 70% 50% at 90% 100%, #2a1030 0%, transparent 55%),
            linear-gradient(180deg, var(--bg-deep) 0%, var(--bg-mid) 55%, var(--bg-vign) 100%);
          font-family: 'Poppins', sans-serif;
          color: var(--cream);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .glow-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          opacity: 0.35;
          pointer-events: none;
          animation: drift 18s ease-in-out infinite;
        }
        .blob-a { width: 380px; height: 380px; background: #7c3a72; top: -120px; left: -80px; }
        .blob-b { width: 300px; height: 300px; background: #d4af37; bottom: -100px; right: -60px; animation-delay: -6s; }
        .blob-c { width: 260px; height: 260px; background: #ff87b2; top: 40%; left: 60%; animation-delay: -11s; opacity: 0.18; }

        @keyframes drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -25px) scale(1.08); }
        }

        .particles { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
        .p-item {
          position: absolute;
          bottom: -20px;
          border-radius: 50%;
          animation-name: rise;
          animation-timing-function: ease-in;
          animation-iteration-count: infinite;
        }
        .p-item.spark { background: var(--gold); box-shadow: 0 0 8px 1px rgba(212,175,55,0.7); }
        .p-item.petal { background: var(--rose-gold); opacity: 0.55; }

        @keyframes rise {
          0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.9; }
          90% { opacity: 0.5; }
          100% { transform: translateY(-115vh) translateX(var(--drift, 0px)) rotate(180deg); opacity: 0; }
        }

        /* ---- cover ---- */
        .cover {
          position: absolute;
          inset: 0;
          z-index: 30;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          background: radial-gradient(circle at 50% 40%, #241028 0%, #120616 80%);
          transition: transform 1s cubic-bezier(.7,0,.2,1), opacity 0.9s ease;
        }
        .cover.hide {
          transform: translateY(-100%);
          opacity: 0;
          pointer-events: none;
        }
        .cover-icon {
          animation: floaty 3s ease-in-out infinite;
          filter: drop-shadow(0 0 18px rgba(212,175,55,0.55));
        }
        @keyframes floaty {
          0%, 100% { transform: translateY(0) rotate(-4deg); }
          50% { transform: translateY(-14px) rotate(4deg); }
        }
        .cover-title {
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: clamp(24px, 4.5vw, 36px);
          font-weight: 500;
          color: var(--rose-gold);
          text-align: center;
          letter-spacing: 0.5px;
        }
        .cover-btn {
          border: 1px solid rgba(212,175,55,0.6);
          background: linear-gradient(135deg, rgba(212,175,55,0.15), rgba(232,180,160,0.1));
          color: var(--cream);
          padding: 14px 34px;
          border-radius: 999px;
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: 16px;
          letter-spacing: 0.3px;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .cover-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 10px 30px -8px rgba(212,175,55,0.55);
          background: linear-gradient(135deg, rgba(212,175,55,0.3), rgba(232,180,160,0.2));
        }
        .cover-btn:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }

        /* ---- content ---- */
        .content {
          position: relative;
          z-index: 5;
          width: 100%;
          max-width: 720px;
          padding: 64px 24px 80px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .eyebrow {
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: clamp(20px, 3.6vw, 28px);
          font-weight: 500;
          color: var(--rose-gold);
          opacity: 0;
          animation: fadeUp 1s ease forwards;
          animation-delay: 0.3s;
        }

        .name {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-style: italic;
          font-size: clamp(56px, 11vw, 108px);
          line-height: 1;
          margin: 6px 0 4px;
          background: linear-gradient(120deg, var(--gold) 10%, var(--rose-gold) 45%, var(--pink) 75%, var(--gold) 100%);
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmer 5s linear infinite;
        }
        @keyframes shimmer {
          to { background-position: 250% center; }
        }
        .letter {
          display: inline-block;
          opacity: 0;
          transform: translateY(30px) rotate(6deg);
          animation: letterIn 0.7s cubic-bezier(.2,.8,.2,1) forwards;
        }
        @keyframes letterIn {
          to { opacity: 1; transform: translateY(0) rotate(0deg); }
        }

        .age-row {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin: 10px 0 40px;
          opacity: 0;
          animation: fadeUp 0.9s ease forwards;
          animation-delay: 1.7s;
        }
        .age-num {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 5vw, 42px);
          font-weight: 700;
          color: var(--gold);
        }
        .age-label {
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: 15px;
          letter-spacing: 0.5px;
          color: var(--rose-gold);
          opacity: 0.85;
        }

        .divider {
          width: 90px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          margin-bottom: 36px;
          opacity: 0;
          animation: fadeUp 0.8s ease forwards;
          animation-delay: 1.9s;
        }

        .message-line {
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: clamp(17px, 2.6vw, 21px);
          font-weight: 400;
          line-height: 2.1;
          color: var(--cream);
          max-width: 560px;
          opacity: 0;
          transform: translateY(18px);
          animation: fadeUp 0.85s ease forwards;
        }
        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .cake-zone {
          margin-top: 56px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          opacity: 0;
          animation: fadeUp 0.9s ease forwards;
        }
        .cake-hint {
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: 14px;
          letter-spacing: 0.3px;
          color: var(--rose-gold);
          opacity: 0.75;
        }

        .cake {
          position: relative;
          width: 240px;
          height: 176px;
          cursor: pointer;
          background: transparent;
          border: none;
          padding: 0;
          transition: transform 0.28s cubic-bezier(.34,1.56,.64,1);
        }
        .cake:hover { transform: scale(1.045) translateY(-3px); }
        .cake:active { transform: scale(0.96); }
        .cake:focus-visible { outline: 2px solid var(--gold); outline-offset: 8px; }

        .cake-stage {
          position: relative;
          width: 340px;
          max-width: 90vw;
          height: 280px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }

        .cake-spotlight {
          position: absolute;
          bottom: 26px;
          left: 50%;
          width: 340px;
          height: 340px;
          transform: translateX(-50%);
          background: radial-gradient(circle, rgba(212,175,55,0.4) 0%, rgba(232,180,160,0.16) 38%, transparent 70%);
          filter: blur(3px);
          animation: spotlightPulse 3.4s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes spotlightPulse {
          0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.75; }
          50% { transform: translateX(-50%) scale(1.14); opacity: 1; }
        }

        .cake-orbit {
          position: absolute;
          bottom: 92px;
          left: 50%;
          width: 0;
          height: 0;
          animation: orbitSpin 16s linear infinite;
          pointer-events: none;
        }
        @keyframes orbitSpin {
          to { transform: rotate(360deg); }
        }
        .orbit-arm {
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 0;
        }
        .orbit-dot {
          position: absolute;
          top: -3px;
          left: -3px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          box-shadow: 0 0 10px 2px currentColor;
          animation: twinkle 1.7s ease-in-out infinite;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.7); }
          50% { opacity: 1; transform: scale(1.4); }
        }

        .cake-float {
          position: relative;
          animation: cakeFloat 4.6s ease-in-out infinite;
        }
        @keyframes cakeFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(0.6deg); }
        }

        .cake-plate {
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 236px;
          height: 28px;
          border-radius: 50%;
          background: radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, transparent 72%);
          filter: blur(2px);
        }

        .cake-tier {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 10px;
          background: linear-gradient(180deg, #55254a, #351530);
          border: 1px solid rgba(232,180,160,0.4);
          box-shadow: inset 0 3px 6px rgba(255,255,255,0.08), 0 6px 14px rgba(0,0,0,0.35);
        }
        .cake-tier::before {
          content: '';
          position: absolute;
          top: -9px;
          left: 2px;
          right: 2px;
          height: 18px;
          background-image: radial-gradient(circle at 9px 9px, transparent 8px, var(--rose-gold) 8px);
          background-size: 18px 18px;
          background-repeat: repeat-x;
          opacity: 0.9;
        }
        .cake-tier::after {
          content: '';
          position: absolute;
          top: 6px;
          left: 8px;
          right: 8px;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,0.7), transparent);
        }
        .tier1 { width: 236px; height: 58px; bottom: 0; }
        .tier2 { width: 176px; height: 48px; bottom: 58px; }
        .tier3 { width: 118px; height: 40px; bottom: 106px; }

        .candle {
          position: absolute;
          bottom: 146px;
          width: 7px;
          height: 36px;
          border-radius: 3px;
          background: repeating-linear-gradient(180deg, var(--gold) 0 7px, var(--cream) 7px 14px);
          box-shadow: 0 0 8px rgba(212,175,55,0.5);
        }
        .c1 { left: 50%; transform: translateX(-50%); }
        .c2 { left: 32%; }
        .c3 { left: 68%; }
        .flame {
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          width: 13px;
          height: 19px;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          background: radial-gradient(circle at 50% 30%, #fff3c4, #ffb84d 55%, #ff7043 100%);
          animation: flicker 0.6s ease-in-out infinite alternate;
          transform-origin: bottom center;
          z-index: 2;
        }
        .flame::after {
          content: '';
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,184,77,0.55), transparent 70%);
          filter: blur(4px);
          z-index: -1;
          animation: haloPulse 1.1s ease-in-out infinite alternate;
        }
        @keyframes haloPulse {
          0% { transform: scale(0.85); opacity: 0.55; }
          100% { transform: scale(1.25); opacity: 1; }
        }
        @keyframes flicker {
          0% { transform: translateX(-50%) scale(1) rotate(-3deg); opacity: 1; }
          100% { transform: translateX(-50%) scale(1.18) rotate(3deg); opacity: 0.85; }
        }
        .cake.blown .flame { animation: none; opacity: 0; transition: opacity 0.3s ease; }
        .cake.blown .flame::after { animation: none; opacity: 0; transition: opacity 0.3s ease; }
        .smoke {
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          background: rgba(230,230,230,0.65);
          border-radius: 50%;
          opacity: 0;
        }
        .cake.blown .smoke { animation: smokeUp 1.5s ease-out forwards; }
        @keyframes smokeUp {
          0% { opacity: 0.75; transform: translate(-50%, 0) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -38px) scale(4.5); }
        }

        .shockwave {
          position: absolute;
          bottom: 130px;
          left: 50%;
          width: 16px;
          height: 16px;
          border: 2px solid var(--gold);
          border-radius: 50%;
          transform: translate(-50%, 0);
          opacity: 0;
          pointer-events: none;
        }
        .cake.blown .shockwave {
          animation: shockExpand 0.85s ease-out forwards;
        }
        @keyframes shockExpand {
          0% { width: 16px; height: 16px; opacity: 0.9; }
          100% { width: 280px; height: 280px; opacity: 0; transform: translate(-50%, 0) translateY(0); margin-left: -132px; margin-bottom: -132px; }
        }

        .cake-caption {
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: 19px;
          font-weight: 500;
          color: var(--gold);
          min-height: 30px;
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .cake-caption.show { opacity: 1; }

        .signature {
          margin-top: 60px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          font-size: 14px;
          letter-spacing: 0.3px;
          color: var(--rose-gold);
          opacity: 0;
          animation: fadeUp 0.9s ease forwards;
        }

        .burst-wrap {
          position: absolute;
          top: -30px;
          left: 50%;
          width: 0;
          height: 0;
          pointer-events: none;
          z-index: 20;
        }
        .burst-dot {
          position: absolute;
          border-radius: 50%;
          top: 0;
          left: 0;
          animation: burstOut 1s cubic-bezier(.2,.7,.3,1) forwards;
        }
        .burst-dot.star {
          border-radius: 0;
          clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
        }
        @keyframes burstOut {
          0% { transform: translate(0, 0) scale(0.4) rotate(0deg); opacity: 1; }
          100% {
            transform:
              translate(calc(cos(var(--angle)) * var(--dist)), calc(sin(var(--angle)) * var(--dist)))
              scale(1) rotate(var(--spin, 180deg));
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .glow-blob, .p-item, .letter, .eyebrow, .name, .age-row, .divider,
          .message-line, .cake-zone, .signature, .flame, .cover-icon,
          .cake-float, .cake-orbit, .cake-spotlight, .orbit-dot, .flame::after {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="glow-blob blob-a" />
      <div className="glow-blob blob-b" />
      <div className="glow-blob blob-c" />

      <div className="particles" aria-hidden="true">
        {ambient.map((p) => (
          <span
            key={p.id}
            className={`p-item ${p.kind}`}
            style={{
              left: p.left + "%",
              width: p.size,
              height: p.size,
              animationDuration: p.duration + "s",
              animationDelay: p.delay + "s",
              "--drift": p.drift + "px",
            }}
          />
        ))}
      </div>

      {!opened && (
        <div className={`cover ${opened ? "hide" : ""}`}>
          <Gift size={56} color="#d4af37" className="cover-icon" strokeWidth={1.4} />
          <p className="cover-title">عندي شي حاجة ليا إكرام...</p>
          <button className="cover-btn" onClick={() => setOpened(true)}>
            حلي داب✨
          </button>
        </div>
      )}

      <div className="content">
        <p className="eyebrow">كل عام ونتي</p>
        <h1 className="name" aria-label="إكرام">
          {"IKRAM".split("").map((ch, i) => (
            <span
              key={i}
              className="letter"
              style={{ animationDelay: `${0.6 + i * 0.09}s` }}
            >
              {ch}
            </span>
          ))}
        </h1>

        <div className="age-row">
          <Star size={16} color="#d4af37" strokeWidth={1.5} />
          <span className="age-num">21</span>
          <span className="age-label">عام ديال زين أو ظرافات</span>
          <Star size={16} color="#d4af37" strokeWidth={1.5} />
        </div>

        <div className="divider" />

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {MESSAGES.map((line, i) => (
            <p
              key={i}
              className="message-line"
              style={{ animationDelay: `${2.1 + i * 0.55}s` }}
            >
              {line}
            </p>
          ))}
        </div>

        <div className="cake-zone" style={{ animationDelay: `${2.1 + MESSAGES.length * 0.55 + 0.3}s` }}>
          <span className="cake-hint">
            <PartyPopper size={14} style={{ display: "inline", marginRight: 6, verticalAlign: -2 }} color="#e8b4a0" />
            كليكي على الكيك باش تطفي الشمعات
          </span>

          <div className="cake-stage">
            <div className="cake-spotlight" />
            <div className="cake-orbit">
              {orbitSparks.map((s, i) => (
                <span
                  key={i}
                  className="orbit-arm"
                  style={{ transform: `rotate(${s.angle}deg) translateX(128px)` }}
                >
                  <span
                    className="orbit-dot"
                    style={{ background: s.color, color: s.color, animationDelay: `${s.delay}s` }}
                  />
                </span>
              ))}
            </div>

            <div className="cake-float">
              <button
                className={`cake ${blown ? "blown" : ""}`}
                onClick={handleBlow}
                aria-label="طفي الشمعات"
              >
                <span className="candle c2">
                  <span className="flame" />
                  <span className="smoke" />
                </span>
                <span className="candle c1">
                  <span className="flame" />
                  <span className="smoke" />
                </span>
                <span className="candle c3">
                  <span className="flame" />
                  <span className="smoke" />
                </span>
                <span className="cake-tier tier3" />
                <span className="cake-tier tier2" />
                <span className="cake-tier tier1" />
                <span className="shockwave" />
                <BurstParticles triggerKey={burstKey} />
              </button>
              <div className="cake-plate" />
            </div>
          </div>

          <span className={`cake-caption ${blown ? "show" : ""}`}>
            نشاء الله كولشي لي تمنيتيه يولي حقيقة 🤍
          </span>
        </div>

        <div className="signature" style={{ animationDelay: `${2.1 + MESSAGES.length * 0.55 + 0.6}s` }}>
          <Heart size={13} color="#ff87b2" fill="#ff87b2" />
          <span>صاحبتك ديما — 5 سنين وزيادة</span>
          <Sparkles size={14} color="#d4af37" />
        </div>
      </div>
    </div>
  );
}