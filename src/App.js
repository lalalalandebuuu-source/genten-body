import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { auth, googleProvider } from "./firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { DEFAULT_EXERCISES, PHASES, CAT_COLORS } from "./data";
import {
  saveSetLog as fbSaveSetLog,
  getSetLogsForDate,
  getSetLogsForMonth,
  saveUserSettings,
  getUserSettings,
  saveCustomExercises,
  getCustomExercises,
} from "./store";

// ============================================================
// TIMER
// ============================================================
function Timer({ seconds: initialSeconds, label, onClose }) {
  const [totalSec, setTotalSec] = useState(initialSeconds);
  const [rem, setRem] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  const [editMin, setEditMin] = useState(String(Math.floor(initialSeconds / 60)));
  const [editSec, setEditSec] = useState(String(initialSeconds % 60));
  const iv = useRef(null);
  const actx = useRef(null);
  const beep = useCallback((f = 880, d = 200) => {
    try {
      if (!actx.current) actx.current = new (window.AudioContext || window.webkitAudioContext)();
      const c = actx.current, o = c.createOscillator(), g = c.createGain();
      o.connect(g); g.connect(c.destination); o.frequency.value = f; g.gain.value = 0.3;
      o.start(); o.stop(c.currentTime + d / 1000);
    } catch (e) {}
  }, []);
  useEffect(() => {
    if (running && rem > 0) {
      iv.current = setInterval(() => {
        setRem((r) => {
          if (r <= 1) { clearInterval(iv.current); setRunning(false); beep(1100, 500); setTimeout(() => beep(1320, 800), 600); return 0; }
          if (r <= 4) beep(660, 100);
          return r - 1;
        });
      }, 1000);
    } else {
      clearInterval(iv.current);
    }
    return () => clearInterval(iv.current);
  }, [running, rem, beep]);
  const applyEdit = () => {
    const newTotal = (parseInt(editMin, 10) || 0) * 60 + (parseInt(editSec, 10) || 0);
    if (newTotal > 0) { setTotalSec(newTotal); setRem(newTotal); }
  };
  const m = Math.floor(rem / 60);
  const s = rem % 60;
  return (
    <div style={timerWrap}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
        <button onClick={onClose} style={closeBtn}>✕</button>
      </div>
      <div style={{ height: 4, background: "#1e293b", borderRadius: 2, overflow: "hidden", marginBottom: 8 }}>
        <div style={{ height: "100%", width: `${totalSec > 0 ? ((totalSec - rem) / totalSec) * 100 : 0}%`, background: rem <= 3 ? "#e94560" : "#4ecdc4", borderRadius: 2, transition: "width 1s linear" }} />
      </div>
      {!running ? (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 4 }}>
          <input value={editMin} onChange={(e) => setEditMin(e.target.value.replace(/\D/g, ""))} onBlur={applyEdit} autoComplete="off" style={{ width: 48, textAlign: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 36, fontWeight: 700, color: "#f1f5f9", background: "#1e293b", border: "1px solid #334155", borderRadius: 6, padding: "2px 0" }} />
          <span style={{ fontSize: 14, color: "#64748b" }}>min</span>
          <input value={editSec} onChange={(e) => setEditSec(e.target.value.replace(/\D/g, ""))} onBlur={applyEdit} autoComplete="off" style={{ width: 48, textAlign: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 36, fontWeight: 700, color: "#f1f5f9", background: "#1e293b", border: "1px solid #334155", borderRadius: 6, padding: "2px 0" }} />
          <span style={{ fontSize: 14, color: "#64748b" }}>sec</span>
        </div>
      ) : (
        <div style={{ textAlign: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 36, fontWeight: 700, color: rem <= 3 && rem > 0 ? "#e94560" : "#f1f5f9", display: "flex", justifyContent: "center", alignItems: "baseline", gap: 4 }}>
          <span>{String(m).padStart(2, "0")}</span>
          <span style={{ fontSize: 14, color: "#64748b" }}>min</span>
          <span>{String(s).padStart(2, "0")}</span>
          <span style={{ fontSize: 14, color: "#64748b" }}>sec</span>
        </div>
      )}
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 10 }}>
        {!running && rem > 0 && <button onClick={() => { applyEdit(); beep(440, 50); setRunning(true); }} style={tbtn("#4ecdc4")}>▶ 開始</button>}
        {running && <button onClick={() => { setRunning(false); clearInterval(iv.current); }} style={tbtn("#f5a623")}>⏸ 停止</button>}
        <button onClick={() => { setRunning(false); clearInterval(iv.current); setRem(totalSec); setEditMin(String(Math.floor(totalSec / 60))); setEditSec(String(totalSec % 60)); }} style={tbtn("#64748b")}>↻</button>
      </div>
    </div>
  );
}

// ============================================================
// EXERCISE DETAIL MODAL
// ============================================================
function ExDetail({ exId, exercises, onClose }) {
  const ex = exercises[exId];
  if (!ex) return null;
  const c = CAT_COLORS[ex.category] || "#94a3b8";
  return (
    <div style={modalBg} onClick={onClose}>
      <div style={{ ...modalBox, border: `1px solid ${c}33` }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <span style={{ fontSize: 10, fontWeight: 700, color: c, background: `${c}18`, padding: "3px 10px", borderRadius: 20, letterSpacing: "0.08em" }}>{ex.categoryLabel}</span>
            <h2 style={{ margin: "8px 0 0", fontSize: 20, fontWeight: 800, color: "#f1f5f9" }}>{ex.name}</h2>
          </div>
          <button onClick={onClose} style={closeBtn}>✕</button>
        </div>
        <Sec t="セットアップ" c={c}><p style={ps}>{ex.setup}</p></Sec>
        <Sec t="動作" c={c}>{ex.motion.map((s, i) => <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}><span style={{ color: c, fontWeight: 800, fontSize: 14, minWidth: 18, fontFamily: "monospace" }}>{i + 1}</span><p style={{ ...ps, margin: 0 }}>{s}</p></div>)}</Sec>
        <Sec t="注意点" c="#e94560"><p style={{ ...ps, color: "#fca5a5" }}>{ex.errors}</p></Sec>
        <Sec t="目的" c="#4ecdc4"><p style={{ ...ps, color: "#94a3b8" }}>{ex.purpose}</p></Sec>
      </div>
    </div>
  );
}
function Sec({ t, c, children }) {
  return <div style={{ marginBottom: 18 }}><div style={{ fontSize: 11, fontWeight: 700, color: c, letterSpacing: "0.1em", marginBottom: 6, borderBottom: `1px solid ${c}33`, paddingBottom: 4 }}>{t}</div>{children}</div>;
}

// ============================================================
// SET ROW
// ============================================================
function SetRow({ setNum, defaultReps, saved, onSave }) {
  const [reps, setReps] = useState(saved?.reps || defaultReps);
  const [rpe, setRpe] = useState(saved?.rpe || "6");
  const [pain, setPain] = useState(saved?.pain || "");
  const [editing, setEditing] = useState(false);
  const [showPain, setShowPain] = useState(false);

  useEffect(() => {
    if (saved) { setReps(saved.reps); setRpe(saved.rpe); setPain(saved.pain || ""); }
  }, [saved]);

  if (saved && !editing) {
    return (
      <div onClick={() => setEditing(true)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0", borderTop: "1px solid #1e293b", cursor: "pointer" }}>
        <span style={{ fontSize: 11, color: "#4ecdc4", fontWeight: 700, minWidth: 40 }}>Set {setNum} ✓</span>
        <span style={{ fontSize: 12, color: "#94a3b8" }}>{saved.reps}</span>
        <span style={{ fontSize: 11, color: "#64748b" }}>RPE {saved.rpe}</span>
        {saved.pain && <span style={{ fontSize: 11, color: "#fca5a5" }}>⚠</span>}
      </div>
    );
  }
  return (
    <div style={{ borderTop: "1px solid #1e293b", paddingTop: 6, marginTop: 4 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: "#64748b", fontWeight: 700, minWidth: 36 }}>Set {setNum}</span>
        <input value={reps} onChange={(e) => setReps(e.target.value)} placeholder={defaultReps} autoComplete="off" name={"r"+setNum+Date.now()} style={{ ...inp, width: 80, padding: "5px 8px", fontSize: 12 }} />
        <button onClick={() => setShowPain(!showPain)} style={{ padding: "4px 8px", background: "transparent", border: "1px solid #334155", borderRadius: 4, color: showPain ? "#fca5a5" : "#475569", fontSize: 10, cursor: "pointer" }}>痛み</button>
        <button onClick={() => { onSave({ reps, rpe, pain }); setEditing(false); }} style={savBtn}>✓</button>
      </div>
      <div style={{ display: "flex", gap: 2, marginBottom: showPain ? 4 : 0 }}>
        <span style={{ fontSize: 9, color: "#475569", minWidth: 28, paddingTop: 4 }}>強度</span>
        {[1,2,3,4,5,6,7,8,9,10].map((n) => (
          <button key={n} onClick={() => setRpe(String(n))} style={{ width: 24, height: 24, borderRadius: 4, border: "none", background: String(n) === rpe ? "#4ecdc4" : "#1e293b", color: String(n) === rpe ? "#0a0f1c" : "#64748b", fontSize: 10, fontWeight: 700, cursor: "pointer", padding: 0 }}>{n}</button>
        ))}
      </div>
      {showPain && <input value={pain} onChange={(e) => setPain(e.target.value)} placeholder="痛み・違和感メモ" autoComplete="off" name={"p"+setNum+Date.now()} style={{ ...inp, padding: "5px 8px", fontSize: 11, marginTop: 2 }} />}
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [tab, setTab] = useState("menu");
  const [phase, setPhase] = useState(0);
  const [sessionIdx, setSessionIdx] = useState(0);
  const [exercises, setExercises] = useState(DEFAULT_EXERCISES);
  const [detailEx, setDetailEx] = useState(null);
  const [timer, setTimer] = useState(null);
  const [setLogs, setSetLogs] = useState({});
  const [calMonth, setCalMonth] = useState(() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; });
  const [calLogs, setCalLogs] = useState({});
  const [showAddEx, setShowAddEx] = useState(false);
  const [newEx, setNewEx] = useState({ name: "", category: "climbing", setup: "", motion: "", errors: "", purpose: "" });
  const [viewPhase, setViewPhase] = useState(null);
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().slice(0, 10);
  const ph = PHASES[phase];
  const sess = ph.sessions[sessionIdx] || ph.sessions[0];

  // --- Auth ---
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => { setUser(u); setAuthLoading(false); });
    return unsub;
  }, []);

  const handleLogin = async () => {
    try { await signInWithPopup(auth, googleProvider); } catch (e) { console.error(e); }
  };
  const handleLogout = async () => { await signOut(auth); };

  // --- Load user data on login ---
  useEffect(() => {
    if (!user) return;
    (async () => {
      setLoading(true);
      try {
        const settings = await getUserSettings(user.uid);
        if (settings) { setPhase(settings.phase ?? 0); }
        const custom = await getCustomExercises(user.uid);
        if (custom && Object.keys(custom).length > 0) {
          setExercises((prev) => ({ ...prev, ...custom }));
        }
        const todayLogs = await getSetLogsForDate(user.uid, today);
        setSetLogs(todayLogs);
      } catch (e) { console.error(e); }
      setLoading(false);
    })();
  }, [user, today]);

  // --- Load calendar logs ---
  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const logs = await getSetLogsForMonth(user.uid, calMonth.y, calMonth.m);
        setCalLogs(logs);
      } catch (e) { console.error(e); }
    })();
  }, [user, calMonth]);

  // --- Save set log ---
  const handleSaveSetLog = async (exId, setNum, data) => {
    const key = `${today}_${exId}_${setNum}`;
    const entry = { ...data, date: today, exerciseId: exId, set: setNum };
    setSetLogs((prev) => ({ ...prev, [key]: entry }));
    if (user) {
      try { await fbSaveSetLog(user.uid, today, exId, setNum, data); } catch (e) { console.error(e); }
    }
  };

  const getSetLog = (exId, setNum) => setLogs[`${today}_${exId}_${setNum}`];

  // --- Save phase change ---
  const handlePhaseChange = async (newPhase) => {
    setPhase(newPhase);
    setSessionIdx(0);
    if (user) {
      try { await saveUserSettings(user.uid, { phase: newPhase }); } catch (e) { console.error(e); }
    }
  };

  // --- Add custom exercise ---
  const addCustomExercise = async () => {
    if (!newEx.name.trim()) return;
    const id = "custom_" + Date.now();
    const catLabels = { climbing: "クライミング", tactical: "タクティカル", core: "体幹", mobility: "モビリティ", forearm: "前腕", foot: "足指" };
    const ex = { id, name: newEx.name, category: newEx.category, categoryLabel: catLabels[newEx.category], setup: newEx.setup, motion: newEx.motion.split("\n").filter(Boolean), errors: newEx.errors, purpose: newEx.purpose };
    const updated = { ...exercises, [id]: ex };
    setExercises(updated);
    setNewEx({ name: "", category: "climbing", setup: "", motion: "", errors: "", purpose: "" });
    setShowAddEx(false);
    if (user) {
      const customOnly = {};
      Object.entries(updated).forEach(([k, v]) => { if (k.startsWith("custom_")) customOnly[k] = v; });
      try { await saveCustomExercises(user.uid, customOnly); } catch (e) { console.error(e); }
    }
  };

  // --- Calendar ---
  const calDays = useMemo(() => {
    const { y, m } = calMonth;
    const first = new Date(y, m, 1);
    const lastDay = new Date(y, m + 1, 0).getDate();
    const startDow = first.getDay();
    const days = [];
    for (let i = 0; i < startDow; i++) days.push(null);
    for (let d = 1; d <= lastDay; d++) days.push(d);
    return days;
  }, [calMonth]);

  const getLogsForDay = (d) => {
    if (!d) return [];
    const dateStr = `${calMonth.y}-${String(calMonth.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    return Object.values(calLogs).filter((l) => l.date === dateStr);
  };

  const [selectedDay, setSelectedDay] = useState(null);

  // --- LOGIN SCREEN ---
  if (authLoading) {
    return <div style={screenCenter}><div style={{ color: "#4ecdc4", fontSize: 14 }}>読み込み中...</div></div>;
  }
  if (!user) {
    return (
      <div style={screenCenter}>
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center", marginBottom: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ecdc4", boxShadow: "0 0 12px #4ecdc466" }} />
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>GENTEN BODY</h1>
          </div>
          <p style={{ color: "#64748b", fontSize: 13, marginBottom: 24 }}>肉体改造トレーニング管理</p>
          <button onClick={handleLogin} style={{ padding: "12px 32px", background: "#f1f5f9", color: "#0a0f1c", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            Googleでログイン
          </button>
        </div>
      </div>
    );
  }

  const TABS = [
    { key: "menu", label: "メニュー", icon: "💪" },
    { key: "calendar", label: "記録", icon: "📅" },
    { key: "dict", label: "種目辞書", icon: "📖" },
    { key: "phases", label: "フェーズ", icon: "🎯" },
  ];

  return (
    <div style={{ fontFamily: "'Noto Sans JP', sans-serif", background: "#0a0f1c", minHeight: "100vh", color: "#f1f5f9", maxWidth: 520, margin: "0 auto", paddingBottom: 70 }}>
      {/* HEADER */}
      <header style={{ padding: "14px 16px 10px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ecdc4", boxShadow: "0 0 8px #4ecdc466" }} />
            <h1 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>GENTEN BODY</h1>
          </div>
          <button onClick={handleLogout} style={{ background: "none", border: "none", color: "#475569", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
            ログアウト
          </button>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#64748b" }}>Phase {phase} ─ {ph.name}</span>
          <select value={phase} onChange={(e) => handlePhaseChange(Number(e.target.value))} style={selectStyle}>
            {PHASES.map((p) => <option key={p.id} value={p.id}>Phase {p.id}: {p.name}</option>)}
          </select>
        </div>
      </header>

      <main style={{ padding: 16 }}>
        {loading && <div style={{ textAlign: "center", padding: 20, color: "#4ecdc4", fontSize: 13 }}>データ読み込み中...</div>}

        {/* ═══════ MENU ═══════ */}
        {tab === "menu" && !loading && (
          <div>
            <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
              {ph.sessions.map((s, i) => (
                <button key={s.id} onClick={() => setSessionIdx(i)} style={{
                  flex: "0 0 auto", padding: "8px 12px", background: sessionIdx === i ? "#1e293b" : "transparent",
                  border: sessionIdx === i ? "1px solid #4ecdc444" : "1px solid #1e293b", borderRadius: 8,
                  color: sessionIdx === i ? "#f1f5f9" : "#64748b", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
                }}>{s.name}</button>
              ))}
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 12 }}>{sess.name} ─ 30分以内 ─ {today}</div>

            {sess.exercises.map((item, idx) => {
              const ex = exercises[item.id];
              if (!ex) return null;
              const c = CAT_COLORS[ex.category] || "#94a3b8";
              return (
                <div key={idx} style={{ background: "#111827", borderRadius: 12, padding: 14, marginBottom: 10, borderLeft: `3px solid ${c}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 2 }}>{ex.name}</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>
                        {item.sets}セット × {item.defaultReps} {item.tempo !== "—" ? `│ テンポ ${item.tempo}` : ""} {item.rest > 0 ? `│ レスト ${item.rest}秒` : ""}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button onClick={() => setDetailEx(item.id)} style={abtn}>📖</button>
                      {item.rest > 0 && <button onClick={() => setTimer({ seconds: item.rest, label: `${ex.name} レスト` })} style={abtn}>⏱</button>}
                    </div>
                  </div>
                  {Array.from({ length: item.sets }, (_, si) => (
                    <SetRow key={si} setNum={si + 1} defaultReps={item.defaultReps} saved={getSetLog(item.id, si + 1)}
                      onSave={(data) => handleSaveSetLog(item.id, si + 1, data)} />
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* ═══════ CALENDAR ═══════ */}
        {tab === "calendar" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <button onClick={() => setCalMonth((p) => ({ y: p.m === 0 ? p.y - 1 : p.y, m: p.m === 0 ? 11 : p.m - 1 }))} style={navBtn}>◀</button>
              <span style={{ fontSize: 16, fontWeight: 700 }}>{calMonth.y}年 {calMonth.m + 1}月</span>
              <button onClick={() => setCalMonth((p) => ({ y: p.m === 11 ? p.y + 1 : p.y, m: p.m === 11 ? 0 : p.m + 1 }))} style={navBtn}>▶</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 8 }}>
              {["日", "月", "火", "水", "木", "金", "土"].map((d) => (
                <div key={d} style={{ textAlign: "center", fontSize: 10, color: "#64748b", padding: 4, fontWeight: 700 }}>{d}</div>
              ))}
              {calDays.map((d, i) => {
                const dayLogs = d ? getLogsForDay(d) : [];
                const hasLog = dayLogs.length > 0;
                const dateStr = d ? `${calMonth.y}-${String(calMonth.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}` : "";
                const isToday = dateStr === today;
                const isSelected = selectedDay === d;
                return (
                  <div key={i} onClick={() => d && setSelectedDay(d)} style={{
                    textAlign: "center", padding: "8px 0", fontSize: 13, borderRadius: 8, cursor: d ? "pointer" : "default",
                    background: isSelected ? "#1e293b" : isToday ? "#111827" : "transparent",
                    border: isToday ? "1px solid #4ecdc444" : "1px solid transparent",
                    color: d ? (hasLog ? "#4ecdc4" : "#cbd5e1") : "transparent", fontWeight: hasLog ? 800 : 400,
                  }}>
                    {d || ""}
                    {hasLog && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ecdc4", margin: "2px auto 0" }} />}
                  </div>
                );
              })}
            </div>

            {/* Selected day detail */}
            {selectedDay && (() => {
              const dayLogs = getLogsForDay(selectedDay);
              const dateStr = `${calMonth.y}-${String(calMonth.m + 1).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`;
              const grouped = {};
              dayLogs.forEach((l) => { if (!grouped[l.exerciseId]) grouped[l.exerciseId] = []; grouped[l.exerciseId].push(l); });
              return (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#94a3b8", marginBottom: 8 }}>{dateStr} の記録</div>
                  {dayLogs.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 20, color: "#475569", fontSize: 13 }}>記録なし</div>
                  ) : (
                    Object.entries(grouped).map(([exId, sets]) => (
                      <div key={exId} style={{ background: "#111827", borderRadius: 10, padding: 12, marginBottom: 6 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9", marginBottom: 6 }}>{exercises[exId]?.name || exId}</div>
                        {sets.sort((a, b) => a.set - b.set).map((s) => (
                          <div key={s.set} style={{ display: "flex", gap: 12, fontSize: 12, color: "#94a3b8", marginBottom: 2 }}>
                            <span style={{ color: "#64748b", minWidth: 42 }}>Set {s.set}</span>
                            <span>{s.reps}</span>
                            <span>RPE {s.rpe}</span>
                            {s.pain && <span style={{ color: "#fca5a5" }}>⚠ {s.pain}</span>}
                          </div>
                        ))}
                      </div>
                    ))
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* ═══════ DICTIONARY ═══════ */}
        {tab === "dict" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: "#94a3b8" }}>全{Object.keys(exercises).length}種目</span>
              <button onClick={() => setShowAddEx(true)} style={{ padding: "6px 14px", background: "#4ecdc4", color: "#0f172a", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>+ 種目追加</button>
            </div>
            {showAddEx && (
              <div style={{ background: "#1e293b", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 12 }}>種目を追加</div>
                <label style={il}>種目名 <input value={newEx.name} onChange={(e) => setNewEx({ ...newEx, name: e.target.value })} style={inp} /></label>
                <label style={il}>カテゴリ
                  <select value={newEx.category} onChange={(e) => setNewEx({ ...newEx, category: e.target.value })} style={inp}>
                    {Object.entries({ climbing: "クライミング", tactical: "タクティカル", core: "体幹", mobility: "モビリティ", forearm: "前腕", foot: "足指" }).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </label>
                <label style={il}>セットアップ <textarea value={newEx.setup} onChange={(e) => setNewEx({ ...newEx, setup: e.target.value })} rows={2} style={{ ...inp, resize: "vertical" }} /></label>
                <label style={il}>動作（改行で分割） <textarea value={newEx.motion} onChange={(e) => setNewEx({ ...newEx, motion: e.target.value })} rows={3} style={{ ...inp, resize: "vertical" }} /></label>
                <label style={il}>注意点 <input value={newEx.errors} onChange={(e) => setNewEx({ ...newEx, errors: e.target.value })} style={inp} /></label>
                <label style={il}>目的 <input value={newEx.purpose} onChange={(e) => setNewEx({ ...newEx, purpose: e.target.value })} style={inp} /></label>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  <button onClick={addCustomExercise} style={{ flex: 1, padding: 10, background: "#4ecdc4", color: "#0f172a", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>追加</button>
                  <button onClick={() => setShowAddEx(false)} style={{ padding: "10px 16px", background: "transparent", color: "#64748b", border: "1px solid #334155", borderRadius: 8, cursor: "pointer" }}>取消</button>
                </div>
              </div>
            )}
            {Object.entries(
              Object.values(exercises).reduce((a, e) => { if (!a[e.categoryLabel]) a[e.categoryLabel] = []; a[e.categoryLabel].push(e); return a; }, {})
            ).map(([cat, exs]) => (
              <div key={cat} style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: CAT_COLORS[exs[0].category], letterSpacing: "0.1em", marginBottom: 6 }}>{cat}</div>
                {exs.map((ex) => (
                  <button key={ex.id} onClick={() => setDetailEx(ex.id)} style={{ display: "block", width: "100%", textAlign: "left", background: "#111827", border: "none", borderRadius: 8, padding: "10px 12px", marginBottom: 4, cursor: "pointer", borderLeft: `3px solid ${CAT_COLORS[ex.category]}` }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>{ex.name}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>{ex.purpose}</div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* ═══════ PHASES ═══════ */}
        {tab === "phases" && (
          <div>
            <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 16 }}>Phase 0 → 5 全フェーズマップ</div>
            <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
              {PHASES.map((p) => (
                <div key={p.id} style={{ flex: 1, height: 6, borderRadius: 3, background: p.id <= phase ? "#4ecdc4" : "#1e293b", transition: "background 0.3s" }} />
              ))}
            </div>
            {PHASES.map((p) => {
              const isActive = p.id === phase;
              const isOpen = viewPhase === p.id;
              return (
                <div key={p.id} style={{ marginBottom: 8 }}>
                  <button onClick={() => setViewPhase(isOpen ? null : p.id)} style={{
                    width: "100%", textAlign: "left", padding: "12px 14px", background: isActive ? "#1e293b" : "#111827",
                    border: isActive ? "1px solid #4ecdc444" : "1px solid transparent", borderRadius: isOpen ? "12px 12px 0 0" : 12, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: isActive ? "#4ecdc4" : "#f1f5f9" }}>
                        Phase {p.id}: {p.name} {isActive && <span style={{ fontSize: 10, background: "#4ecdc422", color: "#4ecdc4", padding: "2px 8px", borderRadius: 10, marginLeft: 6 }}>現在</span>}
                      </div>
                      <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{p.duration} ─ {p.goal}</div>
                    </div>
                    <span style={{ color: "#64748b", fontSize: 14 }}>{isOpen ? "▼" : "▶"}</span>
                  </button>
                  {isOpen && (
                    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderTop: "none", borderRadius: "0 0 12px 12px", padding: 14 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", marginBottom: 8, letterSpacing: "0.08em" }}>トレーニング内容</div>
                      {p.sessions.map((s) => (
                        <div key={s.id} style={{ marginBottom: 12 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9", marginBottom: 4 }}>{s.name}</div>
                          {s.exercises.map((e, i) => {
                            const ex = exercises[e.id];
                            return ex ? (
                              <div key={i} style={{ fontSize: 12, color: "#94a3b8", paddingLeft: 12, marginBottom: 2 }}>
                                <span style={{ color: CAT_COLORS[ex.category], marginRight: 6 }}>●</span>
                                {ex.name} — {e.sets}×{e.defaultReps}
                              </div>
                            ) : null;
                          })}
                        </div>
                      ))}
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#f5a623", marginTop: 12, marginBottom: 8, letterSpacing: "0.08em" }}>昇格テスト</div>
                      {p.test.map((t, i) => (
                        <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4, paddingLeft: 4 }}>
                          <div style={{ width: 18, height: 18, borderRadius: "50%", border: "1.5px solid #334155", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#475569", flexShrink: 0 }}>{i + 1}</div>
                          <div>
                            <span style={{ fontSize: 12, fontWeight: 600, color: "#f1f5f9" }}>{t.label}</span>
                            <span style={{ fontSize: 11, color: "#64748b", marginLeft: 8 }}>{t.target}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* BOTTOM NAV */}
      <nav style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 520, display: "flex", background: "#0f172a", borderTop: "1px solid #1e293b", zIndex: 80 }}>
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            flex: 1, padding: "10px 0 8px", background: "none", border: "none",
            color: tab === t.key ? "#4ecdc4" : "#475569", fontSize: 10, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", textAlign: "center",
          }}>
            <div style={{ fontSize: 18, marginBottom: 2 }}>{t.icon}</div>{t.label}
          </button>
        ))}
      </nav>

      {timer && <Timer seconds={timer.seconds} label={timer.label} onClose={() => setTimer(null)} />}
      {detailEx && <ExDetail exId={detailEx} exercises={exercises} onClose={() => setDetailEx(null)} />}
    </div>
  );
}

// Shared styles
const ps = { margin: "0 0 6px", fontSize: 14, lineHeight: 1.7, color: "#cbd5e1" };
const inp = { background: "#0f172a", border: "1px solid #334155", borderRadius: 6, padding: "8px 10px", color: "#f1f5f9", fontSize: 14, fontFamily: "inherit", width: "100%" };
const il = { fontSize: 11, color: "#94a3b8", fontWeight: 600, display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 };
const abtn = { padding: "4px 8px", background: "transparent", border: "1px solid #334155", borderRadius: 6, color: "#94a3b8", fontSize: 13, cursor: "pointer" };
const navBtn = { background: "none", border: "1px solid #334155", borderRadius: 6, color: "#94a3b8", padding: "6px 12px", fontSize: 14, cursor: "pointer" };
const savBtn = { padding: "4px 12px", background: "#4ecdc4", color: "#0f172a", border: "none", borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: "pointer" };
const selectStyle = { background: "#1e293b", border: "1px solid #334155", color: "#f1f5f9", borderRadius: 6, padding: "4px 8px", fontSize: 11, fontFamily: "inherit" };
const closeBtn = { background: "none", border: "none", color: "#64748b", fontSize: 20, cursor: "pointer", padding: 4 };
const timerWrap = { position: "fixed", bottom: 60, left: "50%", transform: "translateX(-50%)", width: "calc(100% - 32px)", maxWidth: 480, background: "#0f172a", border: "1px solid #334155", borderRadius: 16, padding: 16, boxShadow: "0 -4px 30px rgba(0,0,0,0.7)", zIndex: 90 };
const tbtn = (c) => ({ padding: "8px 20px", background: "transparent", border: `1.5px solid ${c}`, color: c, borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" });
const modalBg = { position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.85)", overflowY: "auto", padding: "20px 16px" };
const modalBox = { maxWidth: 480, margin: "0 auto", background: "#0f172a", borderRadius: 16, padding: 24 };
const screenCenter = { fontFamily: "'Noto Sans JP', sans-serif", background: "#0a0f1c", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" };
