import { useState } from "react";

// ── Font ────────────────────────────────────────────────────────────────────
const _fl = document.createElement("link");
_fl.rel = "stylesheet";
_fl.href = "https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700;800&display=swap";
document.head.appendChild(_fl);

const FONT   = "'Figtree', sans-serif";
const YELLOW = "#F5C518";
const DARK   = "#1c1c1e";
const BG     = "#ffffff";

// Arrow icon
const ArrowIcon = ({ size = 15, color = "#222" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3.5 12.5L12.5 3.5M12.5 3.5H6.5M12.5 3.5V9.5"
      stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ── Bar chart ────────────────────────────────────────────────────────────────
const BarChart = ({ maxBarH = 110 }) => {
  const weeklyData = [
    { day: "S", hours: 1.2 },
    { day: "M", hours: 3.5 },
    { day: "T", hours: 2.8 },
    { day: "W", hours: 4.1 },
    { day: "T", hours: 5.6 },
    { day: "F", hours: 7.0 },  // today / highlight
    { day: "S", hours: 0.8 },
  ];
  const todayIdx = 5;
  const maxVal   = Math.max(...weeklyData.map(d => d.hours));

  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 0 }}>
      {weeklyData.map((item, i) => {
        const barH   = Math.max((item.hours / maxVal) * maxBarH, 6);
        const active = i === todayIdx;

        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            {/* Tooltip above today's bar */}
            {active && (
              <div style={{
                background: YELLOW,
                color: DARK,
                fontSize: 11,
                fontWeight: 700,
                fontFamily: FONT,
                padding: "4px 8px",
                borderRadius: 20,
                whiteSpace: "nowrap",
                marginBottom: 2,
              }}>
                {item.hours}h
              </div>
            )}
            {/* Spacer so non-active bars align at baseline */}
            {!active && <div style={{ height: 24 }} />}

            {/* Bar */}
            <div style={{
              width: 10,
              height: barH,
              borderRadius: 8,
              background: active ? YELLOW : DARK,
              opacity: active ? 1 : 0.85,
              transition: "height 0.4s ease",
            }} />

            {/* Dot */}
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: active ? YELLOW : DARK,
              opacity: active ? 1 : 0.7,
            }} />

            {/* Day label */}
            <span style={{ fontSize: 12, color: "#888", fontFamily: FONT }}>{item.day}</span>
          </div>
        );
      })}
    </div>
  );
};

// ── Main component ───────────────────────────────────────────────────────────
const ProgressCard = () => {
  const [expanded, setExpanded] = useState(false);

  const arrowBtnStyle = {
    width: 36, height: 36, borderRadius: "50%",
    background: "#f2f2f0",
    border: "none",
    cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    flexShrink: 0,
  };

  const CardBody = ({ modal = false }) => (
    <div style={{
      background: BG,
      borderRadius: modal ? 36 : 28,
      padding: modal ? "36px 40px 40px" : "24px 24px 28px",
      fontFamily: FONT,
      userSelect: "none",
      width: modal ? "min(440px, 90vw)" : "100%",
      boxShadow: modal ? "0 48px 120px rgba(0,0,0,0.28)" : "0 4px 24px rgba(0,0,0,0.07)",
      animation: modal ? "slideUp 0.25s ease" : "none",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontSize: modal ? 22 : 18, fontWeight: 600, color: DARK, fontFamily: FONT }}>
          Progress
        </span>
        {modal ? (
          <button
            onClick={() => setExpanded(false)}
            style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "rgba(0,0,0,0.08)", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, color: "#555",
            }}
          >×</button>
        ) : (
          <button style={arrowBtnStyle} onClick={() => setExpanded(true)}>
            <ArrowIcon />
          </button>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: modal ? 36 : 28 }}>
        <span style={{ fontSize: modal ? 52 : 40, fontWeight: 700, color: DARK, fontFamily: FONT, letterSpacing: "-2px", lineHeight: 1 }}>
          6.1 h
        </span>
        <div>
          <div style={{ fontSize: modal ? 14 : 12, color: "#888", fontFamily: FONT, fontWeight: 500, lineHeight: 1.3 }}>
            Work Time
          </div>
          <div style={{ fontSize: modal ? 14 : 12, color: "#888", fontFamily: FONT, fontWeight: 500 }}>
            this week
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <BarChart maxBarH={modal ? 150 : 110} />
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp {
          from { opacity: 0; transform: scale(0.93) translateY(20px) }
          to   { opacity: 1; transform: scale(1) translateY(0) }
        }
      `}</style>

      <CardBody />

      {expanded && (
        <div
          onClick={(e) => e.target === e.currentTarget && setExpanded(false)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(10,10,8,0.52)",
            backdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 9999,
            animation: "fadeIn 0.2s ease",
          }}
        >
          <CardBody modal />
        </div>
      )}
    </>
  );
};

export default ProgressCard;