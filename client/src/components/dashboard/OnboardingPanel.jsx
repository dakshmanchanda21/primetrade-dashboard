import { useState } from "react";

// ── Font injection ─────────────────────────────────────────────────────────
const _link = document.createElement("link");
_link.rel = "stylesheet";
_link.href = "https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700&display=swap";
document.head.appendChild(_link);

// ── Design tokens ──────────────────────────────────────────────────────────
const FONT   = "'Figtree', sans-serif";
const YELLOW = "#F5C518";
const DARK   = "#1c1c1e";
const CARD_BG = "#2a2a2c";
const LIGHT_BG = "linear-gradient(145deg, #f7f4ea, #ede9d5)";

// ── Initial data ───────────────────────────────────────────────────────────
const INITIAL_TASKS = [
  { id: 1, label: "Interview",        time: "Sep 13, 08:30", icon: "🖥",  done: true  },
  { id: 2, label: "Team Meeting",     time: "Sep 13, 10:30", icon: "⚡",  done: true  },
  { id: 3, label: "Project Update",   time: "Sep 13, 13:00", icon: "💬",  done: false },
  { id: 4, label: "Discuss Q3 Goals", time: "Sep 13, 14:45", icon: "✏️",  done: false },
  { id: 5, label: "HR Policy Review", time: "Sep 13, 16:30", icon: "🔗",  done: false },
];

// ── Arrow icon ─────────────────────────────────────────────────────────────
const ArrowIcon = ({ size = 16, color = "#222" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d="M3.5 12.5L12.5 3.5M12.5 3.5H6.5M12.5 3.5V9.5"
      stroke={color} strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

// ── Check icon ─────────────────────────────────────────────────────────────
const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="9" fill={YELLOW} />
    <path d="M5 9.5L7.5 12L13 6.5" stroke="#1c1c1e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EmptyCheck = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="8" stroke="#555" strokeWidth="1.5" fill="none"/>
  </svg>
);

// ── Percentage bar segment ─────────────────────────────────────────────────
// Yellow = completed, Black = in-progress (marked done but w/ a twist), Grey = remaining
// We derive: yellow=done%, black=in-progress%, grey=remaining%
// In this UI: yellow = done/total, black = ~in-progress slot (fixed 25%), grey = rest
// Actually: yellow=done%, the 3 pills represent 3 categories. Let's make them
// individually configurable with labels: Task (yellow), In Progress (black), Pending (grey)

const PercentBar = ({ yellow, black, grey }) => {
  const total = yellow + black + grey;
  const yPct = total > 0 ? (yellow / total) * 100 : 0;
  const bPct = total > 0 ? (black / total) * 100 : 0;
  const gPct = total > 0 ? (grey / total) * 100 : 0;

  const pill = (pct, bg, label, radius) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: `0 0 ${pct}%`, minWidth: pct > 0 ? 32 : 0 }}>
      <span style={{ fontSize: 12, color: "#888", fontFamily: FONT, fontWeight: 500 }}>{Math.round(pct)}%</span>
      <div style={{
        height: 40,
        background: bg,
        borderRadius: radius,
        transition: "flex 0.5s ease",
      }} />
    </div>
  );

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
        {yPct > 0 && pill(yPct, YELLOW,  "Task",        "20px")}
        {bPct > 0 && pill(bPct, DARK,     "In Progress", "20px")}
        {gPct > 0 && pill(gPct, "#b0b0b0","Pending",     "20px")}
      </div>
    </div>
  );
};

// ── Task row ───────────────────────────────────────────────────────────────
const TaskRow = ({ task, onToggle, compact = false }) => (
  <div
    onClick={() => onToggle(task.id)}
    style={{
      display: "flex", alignItems: "center", gap: 14,
      padding: compact ? "10px 0" : "13px 0",
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      cursor: "pointer",
      transition: "opacity 0.2s",
    }}
  >
    {/* Icon circle */}
    {!compact && (
      <div style={{
        width: 40, height: 40, borderRadius: "50%",
        background: task.done ? "#3a3a3c" : "#3a3a3c",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16, flexShrink: 0,
        opacity: task.done ? 0.6 : 1,
      }}>
        {task.icon}
      </div>
    )}

    {/* Label + time */}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{
        fontSize: compact ? 14 : 15,
        fontWeight: 500,
        fontFamily: FONT,
        color: task.done ? "#666" : "#eee",
        textDecoration: task.done ? "line-through" : "none",
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
      }}>
        {task.label}
      </div>
      {!compact && (
        <div style={{ fontSize: 12, color: "#666", fontFamily: FONT, marginTop: 2 }}>
          {task.time}
        </div>
      )}
    </div>

    {/* Check */}
    <div style={{ flexShrink: 0 }}>
      {task.done ? <CheckIcon /> : <EmptyCheck />}
    </div>
  </div>
);

// ── Main Onboarding component ──────────────────────────────────────────────
const Onboarding = () => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [expanded, setExpanded] = useState(false);

  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done } : t));

  const done  = tasks.filter((t) => t.done).length;
  const total = tasks.length;
  const pct   = Math.round((done / total) * 100);

  // Bar distribution: yellow=done, black=1 in-progress slot if any pending, grey=rest
  const inProgress = done < total ? 1 : 0;
  const pending    = total - done - inProgress;
  const yellowVal  = done;
  const blackVal   = inProgress;
  const greyVal    = pending;

  const arrowBtnStyle = {
    width: 36, height: 36, borderRadius: "50%",
    background: "rgba(255,255,255,0.12)",
    border: "none", cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    backdropFilter: "blur(4px)",
  };

  // ── Widget card ──────────────────────────────────────────────────────────
  const WidgetContent = ({ modal = false }) => (
    <div style={{
      width: modal ? "min(480px, 90vw)" : 340,
      background: LIGHT_BG,
      borderRadius: modal ? 36 : 28,
      padding: modal ? "32px 36px 36px" : "22px 22px 0",
      fontFamily: FONT,
      userSelect: "none",
      boxShadow: modal ? "0 48px 120px rgba(0,0,0,0.35)" : "0 24px 64px rgba(0,0,0,0.13)",
      animation: modal ? "slideUp 0.25s ease" : "none",
      overflow: "hidden",
    }}>
      {/* Top header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: modal ? 24 : 20, fontWeight: 600, color: DARK, fontFamily: FONT }}>
          Onboarding
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: modal ? 32 : 26, fontWeight: 700, color: DARK, fontFamily: FONT, letterSpacing: "-1px" }}>
            {pct}%
          </span>
          {!modal && (
            <button
              style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "white", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
              }}
              onClick={() => setExpanded(true)}
            >
              <ArrowIcon size={16} color="#222" />
            </button>
          )}
          {modal && (
            <button
              style={{
                width: 38, height: 38, borderRadius: "50%",
                background: "rgba(0,0,0,0.08)", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, color: "#555", fontFamily: FONT,
              }}
              onClick={() => setExpanded(false)}
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Percentage bars */}
      <PercentBar yellow={yellowVal} black={blackVal} grey={greyVal} />

      {/* Dark card section */}
      <div style={{
        background: CARD_BG,
        borderRadius: modal ? "20px" : "20px 20px 0 0",
        padding: modal ? "22px 24px 24px" : "20px 20px 24px",
        marginTop: 4,
        marginLeft: modal ? 0 : -22,
        marginRight: modal ? 0 : -22,
      }}>
        {/* Dark card header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <span style={{ fontSize: modal ? 18 : 16, fontWeight: 600, color: "#eee", fontFamily: FONT }}>
            Onboarding Task
          </span>
          <span style={{ fontSize: modal ? 28 : 24, fontWeight: 700, color: "#eee", fontFamily: FONT, letterSpacing: "-0.5px" }}>
            {done}/{total}
          </span>
        </div>

        {/* Task list */}
        <div>
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={toggleTask} compact={false} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp {
          from { opacity: 0; transform: scale(0.93) translateY(20px) }
          to   { opacity: 1; transform: scale(1)    translateY(0) }
        }
      `}</style>

      <WidgetContent />

      {expanded && (
        <div
          onClick={(e) => e.target === e.currentTarget && setExpanded(false)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(10,10,8,0.55)",
            backdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 9999,
            animation: "fadeIn 0.2s ease",
          }}
        >
          <WidgetContent modal />
        </div>
      )}
    </>
  );
};

export default Onboarding;