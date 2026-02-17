import { useState, useEffect, useRef } from "react";

// Inject Google Font
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700&display=swap";
document.head.appendChild(fontLink);

const FONT = "'Figtree', sans-serif";
const BG = "linear-gradient(145deg, #f7f4ea, #ede9d5)";
const YELLOW = "#F5C518";
const DARK = "#1c1c1e";

// ── Reusable circle timer SVG ──────────────────────────────────────────────
const CircleTimer = ({ size, strokeWidth, seconds, maxTime, mode }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(seconds / maxTime, 1);
  const dashOffset = circumference - progress * circumference;
  const tickCount = 60;

  const ticks = Array.from({ length: tickCount }, (_, i) => {
    const angle = (i / tickCount) * 360 - 90;
    const rad = (angle * Math.PI) / 180;
    const cx = size / 2;
    const cy = size / 2;
    const tickLen = i % 5 === 0 ? 10 : 6;
    const outerR = radius - strokeWidth / 2 - 4;
    const innerR = outerR - tickLen;
    return {
      x1: cx + outerR * Math.cos(rad),
      y1: cy + outerR * Math.sin(rad),
      x2: cx + innerR * Math.cos(rad),
      y2: cy + innerR * Math.sin(rad),
      major: i % 5 === 0,
    };
  });

  const formatTime = () => {
    const display = mode === "pomodoro" ? Math.max(maxTime - seconds, 0) : seconds;
    const mins = Math.floor(display / 60);
    const secs = display % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const fontSize = size > 260 ? 64 : 38;
  const subSize = size > 260 ? 18 : 13;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        {ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1} y1={t.y1}
            x2={t.x2} y2={t.y2}
            stroke={t.major ? "#c2bbaa" : "#d8d2c0"}
            strokeWidth={t.major ? 2 : 1.2}
            strokeLinecap="round"
          />
        ))}

        {progress > 0 && (
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={YELLOW}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
        )}
      </svg>

      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        textAlign: "center",
        fontFamily: FONT,
      }}>
        <div style={{
          fontSize, fontWeight: 400, color: DARK,
          letterSpacing: "-1px", lineHeight: 1, marginBottom: 6,
        }}>
          {formatTime()}
        </div>
        <div style={{ fontSize: subSize, color: "#999", fontWeight: 400, letterSpacing: "0.01em" }}>
          Work Time
        </div>
      </div>
    </div>
  );
};

// ── Arrow icon (diagonal, top-right) ──────────────────────────────────────
const ArrowIcon = ({ size = 16, color = "#000" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d="M3.5 12.5L12.5 3.5M12.5 3.5H6.5M12.5 3.5V9.5"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ── Clock icon ─────────────────────────────────────────────────────────────
const ClockIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2.2" />
    <path d="M12 7.5v4.5l2.5 2.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ── Shared controls row ────────────────────────────────────────────────────
const Controls = ({ isRunning, onPlay, onPause, onModeSwitch, mode, btnSize = 50 }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <div style={{ display: "flex", gap: 12 }}>
      <button onClick={onPlay} disabled={isRunning}
        style={{
          width: btnSize, height: btnSize, borderRadius: "50%", border: "none",
          cursor: isRunning ? "default" : "pointer", background: "white",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: isRunning ? 0.4 : 1, transition: "opacity 0.2s",
        }}>
        <svg width="13" height="16" viewBox="0 0 13 16" fill="none">
          <path d="M1 1L12 8L1 15V1Z" fill={DARK} />
        </svg>
      </button>

      <button onClick={onPause} disabled={!isRunning}
        style={{
          width: btnSize, height: btnSize, borderRadius: "50%", border: "none",
          cursor: !isRunning ? "default" : "pointer", background: "white",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: !isRunning ? 0.4 : 1, transition: "opacity 0.2s",
        }}>
        <svg width="12" height="16" viewBox="0 0 12 16" fill="none">
          <rect x="0" y="0" width="4" height="16" rx="2" fill={DARK} />
          <rect x="8" y="0" width="4" height="16" rx="2" fill={DARK} />
        </svg>
      </button>
    </div>

    <button onClick={onModeSwitch}
      title={mode === "count" ? "Switch to Pomodoro (25 min)" : "Switch to Count Up"}
      style={{
        width: btnSize, height: btnSize, borderRadius: "50%", border: "none",
        cursor: "pointer", background: DARK,
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
      }}>
      <ClockIcon size={btnSize * 0.44} />
    </button>
  </div>
);

// ── Main component ─────────────────────────────────────────────────────────
const TimeTracker = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("count");
  const [expanded, setExpanded] = useState(false);
  const intervalRef = useRef(null);

  const MAX_TIME = mode === "count" ? 3600 : 1500;

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (mode === "pomodoro" && prev >= MAX_TIME) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode]);

  const handleModeSwitch = () => {
    setMode((m) => (m === "count" ? "pomodoro" : "count"));
    setSeconds(0);
    setIsRunning(false);
  };

  const modeLabel = mode === "pomodoro" ? "Pomodoro · 25 min" : "Count up · 60 min";

  const arrowBtnStyle = {
    width: 36, height: 36, borderRadius: "50%",
    background: "white", border: "none", cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp {
          from { opacity: 0; transform: scale(0.92) translateY(24px) }
          to   { opacity: 1; transform: scale(1)    translateY(0) }
        }
      `}</style>

      {/* ── Widget card ─────────────────────────────────────────────── */}
      <div style={{
        width: "100%",
        height: "100%",
        background: BG,
        borderRadius: 28,
        padding: 24,
        fontFamily: FONT,
        position: "relative",
        boxShadow: "0 24px 64px rgba(0,0,0,0.13)",
        userSelect: "none",
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <span style={{ fontSize: 20, fontWeight: 600, color: DARK, fontFamily: FONT, letterSpacing: "-0.3px" }}>
            Time tracker
          </span>
          <button style={arrowBtnStyle} onClick={() => setExpanded(true)}>
            <ArrowIcon size={16} color="#000" />
          </button>
        </div>

        {/* Circle */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <CircleTimer size={190} strokeWidth={12} seconds={seconds} maxTime={MAX_TIME} mode={mode} />
        </div>

        {/* Controls */}
        <Controls
          isRunning={isRunning}
          onPlay={() => setIsRunning(true)}
          onPause={() => setIsRunning(false)}
          onModeSwitch={handleModeSwitch}
          mode={mode}
          btnSize={50}
        />

        <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "#b0a890", fontFamily: FONT, fontWeight: 600 }}>
          {modeLabel}
        </div>
      </div>

      {/* ── Fullscreen expand modal ──────────────────────────────────── */}
      {expanded && (
        <div
          onClick={(e) => e.target === e.currentTarget && setExpanded(false)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(20,18,12,0.5)",
            backdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 9999,
            animation: "fadeIn 0.2s ease",
          }}
        >
          <div style={{
            width: "min(500px, 90vw)",
            background: BG,
            borderRadius: 36,
            padding: "36px 40px 40px",
            fontFamily: FONT,
            position: "relative",
            boxShadow: "0 48px 120px rgba(0,0,0,0.32)",
            userSelect: "none",
            animation: "slideUp 0.25s ease",
          }}>
            {/* Modal header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
              <span style={{ fontSize: 26, fontWeight: 600, color: DARK, fontFamily: FONT, letterSpacing: "-0.5px" }}>
                Time tracker
              </span>
              <button
                onClick={() => setExpanded(false)}
                style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "white", border: "none", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
                  fontFamily: FONT, fontSize: 22, color: "#555", lineHeight: 1,
                  paddingBottom: 1,
                }}
              >
                ×
              </button>
            </div>

            {/* Big circle */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 44 }}>
              <CircleTimer size={300} strokeWidth={18} seconds={seconds} maxTime={MAX_TIME} mode={mode} />
            </div>

            {/* Controls */}
            <Controls
              isRunning={isRunning}
              onPlay={() => setIsRunning(true)}
              onPause={() => setIsRunning(false)}
              onModeSwitch={handleModeSwitch}
              mode={mode}
              btnSize={62}
            />

            <div style={{ textAlign: "center", marginTop: 18, fontSize: 13, color: "#b0a890", fontFamily: FONT, fontWeight: 600 }}>
              {modeLabel}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TimeTracker;