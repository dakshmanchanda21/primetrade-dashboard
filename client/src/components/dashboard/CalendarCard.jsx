import { useState, useRef } from "react";

// ── Font ─────────────────────────────────────────────────────────────────────
const _fl = document.createElement("link");
_fl.rel = "stylesheet";
_fl.href = "https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700&display=swap";
document.head.appendChild(_fl);

const FONT   = "'Figtree', sans-serif";
const DARK   = "#1c1c1e";
const WHITE  = "#ffffff";
const YELLOW = "#F5C518";

// ── Icons ─────────────────────────────────────────────────────────────────────
const ArrowIcon = ({ size = 15, color = "#222" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3.5 12.5L12.5 3.5M12.5 3.5H6.5M12.5 3.5V9.5"
      stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronIcon = ({ dir = "left", size = 13, color = "#555" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    {dir === "left"
      ? <path d="M10 3L5 8L10 13" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      : <path d="M6 3L11 8L6 13"  stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    }
  </svg>
);

// ── Constants ─────────────────────────────────────────────────────────────────
const MONTHS_FULL  = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAY_LABELS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

// ── Events DB (keyed by ISO date) ─────────────────────────────────────────────
const EVENTS_DB = {
  "2024-09-24": [{ start:8,  end:9.5, title:"Weekly Team Sync",   sub:"Discuss progress on projects", avatars:["#c9a","#a9c","#9ca"] }],
  "2024-09-26": [{ start:10, end:11,  title:"Onboarding Session", sub:"Introduction for new hires",   avatars:["#f9b","#b9f"] }],
  "2024-10-01": [{ start:9,  end:10.5,title:"Product Review",     sub:"Q4 roadmap walkthrough",       avatars:["#afc","#fca"] }],
  "2024-10-03": [{ start:11, end:12,  title:"Design Sync",        sub:"Component library updates",    avatars:["#9bc","#cb9"] }],
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const toIso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

// Get all days in a month
const getMonthDays = (year, month) => {
  const count = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: count }, (_, i) => new Date(year, month, i + 1));
};

// ── Nav month pill button ─────────────────────────────────────────────────────
const MonthNavBtn = ({ label, onClick }) => (
  <button onClick={onClick} style={{
    padding: "6px 14px", borderRadius: 20,
    background: WHITE, border: "1px solid #e8e8e8",
    cursor: "pointer", fontFamily: FONT, fontSize: 13,
    fontWeight: 500, color: "#555",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    whiteSpace: "nowrap",
  }}>
    {label}
  </button>
);

// ── Week grid (6 days visible, horizontally scrollable) ──────────────────────
const WeekGrid = ({ days, compact = false }) => {
  const COL_W  = compact ? 100 : 130;
  const HOUR_H = compact ? 68 : 82;
  const LABEL_W = compact ? 62 : 72;
  const hours  = [8, 9, 10, 11, 12, 13];
  const today  = new Date();
  const todayIso = toIso(today);

  return (
    <div style={{ overflowX: "auto", scrollbarWidth: "none" }}>
      <div style={{ minWidth: LABEL_W + days.length * COL_W }}>

        {/* Day header row */}
        <div style={{ display: "flex", paddingLeft: LABEL_W, borderBottom: "1px solid #f0f0f0", paddingBottom: 10, marginBottom: 0 }}>
          {days.map((d, i) => {
            const iso     = toIso(d);
            const isToday = iso === todayIso;
            return (
              <div key={i} style={{ width: COL_W, textAlign: "center", fontFamily: FONT }}>
                <div style={{ fontSize: 11, color: "#bbb", marginBottom: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  {DAY_LABELS[d.getDay()]}
                </div>
                <div style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  width: 30, height: 30, borderRadius: "50%",
                  background: isToday ? DARK : "transparent",
                  fontSize: 15, fontWeight: isToday ? 700 : 400,
                  color: isToday ? WHITE : "#444",
                }}>
                  {d.getDate()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Time grid */}
        <div style={{ position: "relative" }}>
          {hours.map((h) => (
            <div key={h} style={{ display: "flex", height: HOUR_H, borderBottom: "1px solid #f7f7f7", alignItems: "flex-start" }}>
              <div style={{ width: LABEL_W, flexShrink: 0, paddingTop: 7, fontSize: 11, color: "#ccc", fontFamily: FONT, paddingLeft: 2 }}>
                {h}:00 {h < 12 ? "am" : "pm"}
              </div>
              {/* Column separators */}
              {days.map((_, ci) => (
                <div key={ci} style={{ width: COL_W, height: "100%", borderLeft: ci > 0 ? "1px dashed #f0f0f0" : "none" }} />
              ))}
            </div>
          ))}

          {/* Event cards overlaid on the grid */}
          {days.map((d, ci) => {
            const iso  = toIso(d);
            const evs  = EVENTS_DB[iso] || [];
            return evs.map((ev, ei) => {
              const topPx    = (ev.start - 8) * HOUR_H;
              const heightPx = Math.max((ev.end - ev.start) * HOUR_H - 6, 48);
              const leftPx   = LABEL_W + ci * COL_W + 6;
              return (
                <div key={`${ci}-${ei}`} style={{
                  position: "absolute",
                  top: topPx, left: leftPx,
                  width: COL_W - 12, height: heightPx,
                  background: DARK,
                  borderRadius: 14,
                  padding: compact ? "9px 11px" : "12px 14px",
                  display: "flex", flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.18)",
                  zIndex: 2,
                }}>
                  <div style={{
                    fontSize: compact ? 12 : 13, fontWeight: 600,
                    color: WHITE, fontFamily: FONT, lineHeight: 1.35,
                  }}>
                    {ev.title}
                  </div>
                  {/* Avatar dots */}
                  <div style={{ display: "flex", marginTop: 6 }}>
                    {ev.avatars.map((c, ai) => (
                      <div key={ai} style={{
                        width: compact ? 18 : 22, height: compact ? 18 : 22,
                        borderRadius: "50%", background: c,
                        border: "2px solid " + DARK,
                        marginLeft: ai > 0 ? -6 : 0,
                      }}/>
                    ))}
                  </div>
                </div>
              );
            });
          })}
        </div>

      </div>
    </div>
  );
};

// ── Main CalendarCard ─────────────────────────────────────────────────────────
const CalendarCard = () => {
  const now     = new Date();
  const [year,  setYear]  = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [dayOffset, setDayOffset] = useState(0); // which 6-day window to show within the month
  const [expanded, setExpanded]   = useState(false);

  const allDays   = getMonthDays(year, month);
  // Show 6 days starting from dayOffset (scroll left/right within month)
  const visibleDays = allDays.slice(dayOffset, dayOffset + 6);

  const prevMonth = () => {
    setDayOffset(0);
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    setDayOffset(0);
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const prevLabel = MONTHS_SHORT[(month - 1 + 12) % 12];
  const nextLabel = MONTHS_SHORT[(month + 1) % 12];

  const arrowBtnStyle = {
    width: 34, height: 34, borderRadius: "50%",
    background: WHITE, border: "1px solid rgba(0,0,0,0.08)",
    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)", flexShrink: 0,
  };

  const CardBody = ({ modal = false }) => {
    // In modal, show all days; in widget show 6 at a time
    const gridDays = modal ? allDays : visibleDays;

    return (
      <div style={{
        background: WHITE,
        borderRadius: modal ? 32 : 28,
        padding: modal ? "28px 32px 24px" : "20px 20px 16px",
        fontFamily: FONT,
        userSelect: "none",
        width: modal ? "min(820px, 96vw)" : "100%",
        boxShadow: modal ? "0 48px 120px rgba(0,0,0,0.26)" : "0 4px 24px rgba(0,0,0,0.07)",
        animation: modal ? "slideUp 0.25s ease" : "none",
        overflow: "hidden",
      }}>

        {/* ── Header ── */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: 18 }}>

          {/* Left: prev-month name pill */}
          <MonthNavBtn label={`← ${prevLabel}`} onClick={prevMonth} />

          {/* Centre: current month + year */}
          <span style={{
            fontSize: modal ? 18 : 16, fontWeight: 600, color: DARK,
            fontFamily: FONT, textAlign: "center", flex: 1,
          }}>
            {MONTHS_FULL[month]} {year}
          </span>

          {/* Right: next-month name pill + expand */}
          <div style={{ display:"flex", alignItems:"center", gap: 10 }}>
            <MonthNavBtn label={`${nextLabel} →`} onClick={nextMonth} />
            {!modal ? (
              <button style={arrowBtnStyle} onClick={() => setExpanded(true)}>
                <ArrowIcon size={14} color="#333" />
              </button>
            ) : (
              <button onClick={() => setExpanded(false)} style={{
                width:34, height:34, borderRadius:"50%",
                background:"rgba(0,0,0,0.07)", border:"none", cursor:"pointer",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:19, color:"#555",
              }}>×</button>
            )}
          </div>
        </div>

        {/* ── Day scroll strip (widget only: prev/next 6 days) ── */}
        {!modal && (
          <div style={{ display:"flex", alignItems:"center", gap: 8, marginBottom: 10 }}>
            <button
              onClick={() => setDayOffset(o => Math.max(0, o - 6))}
              disabled={dayOffset === 0}
              style={{ ...arrowBtnStyle, opacity: dayOffset === 0 ? 0.3 : 1 }}
            >
              <ChevronIcon dir="left" />
            </button>
            <span style={{ fontSize:12, color:"#bbb", fontFamily:FONT, flex:1, textAlign:"center" }}>
              {visibleDays[0]?.getDate()} – {visibleDays[visibleDays.length-1]?.getDate()} {MONTHS_SHORT[month]}
            </span>
            <button
              onClick={() => setDayOffset(o => Math.min(allDays.length - 6, o + 6))}
              disabled={dayOffset + 6 >= allDays.length}
              style={{ ...arrowBtnStyle, opacity: dayOffset + 6 >= allDays.length ? 0.3 : 1 }}
            >
              <ChevronIcon dir="right" />
            </button>
          </div>
        )}

        {/* ── Grid ── */}
        <div style={{ maxHeight: modal ? 480 : 320, overflowY: "auto", scrollbarWidth:"none" }}>
          <WeekGrid days={gridDays} compact={!modal} />
        </div>
      </div>
    );
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn  { from{opacity:0}to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:scale(0.93) translateY(20px)}to{opacity:1;transform:scale(1) translateY(0)} }
        *::-webkit-scrollbar { display:none; }
      `}</style>

      <CardBody />

      {expanded && (
        <div
          onClick={(e) => e.target === e.currentTarget && setExpanded(false)}
          style={{
            position:"fixed", inset:0,
            background:"rgba(10,10,8,0.52)",
            backdropFilter:"blur(8px)",
            display:"flex", alignItems:"center", justifyContent:"center",
            zIndex:9999, animation:"fadeIn 0.2s ease",
          }}
        >
          <CardBody modal />
        </div>
      )}
    </>
  );
};

export default CalendarCard;