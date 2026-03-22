"use client";

import React, {
  useState, useRef, useEffect, FormEvent, useCallback, KeyboardEvent,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Message = { id: number; role: "user" | "assistant"; text: string; timestamp: string };
type Screen  = "wizard" | "chat";
type Modal   = "error" | "devmode" | null;

// ─── Timestamp formatter ──────────────────────────────────────────────────────
function getTimestamp(): string {
  const now = new Date();
  const h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = String(h % 12 || 12).padStart(2, "0");
  return `${h12}:${m}:${s} ${ampm}`;
}

// ─── Konami sequence ──────────────────────────────────────────────────────────
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

// ─── Wizard steps ─────────────────────────────────────────────────────────────
const WIZARD_STEPS = [
  { title: "Welcome to the Internet Troubleshooter Wizard", icon: "🧙",
    body: "This wizard will help you diagnose and fix problems with your Internet connection, software, and cyberspace experience." },
  { title: "Step 1 of 3 — Detecting Hardware", icon: "🖨️",
    body: "Scanning for modem… 56K modem detected.\nChecking IRQ ports… OK.\nVerifying Windows 98 registry keys… OK." },
  { title: "Step 2 of 3 — Connecting to Mainframe", icon: "📺",
    body: "Please ensure your phone line is plugged into the modem.\nDo not pick up the phone during connection." },
  { title: "Step 3 of 3 — Ready!", icon: "✅",
    body: "The troubleshooter is ready. You are connected to the Information Superhighway.\nTalk to Chip, your certified Microsoft-approved Tech Support Agent." },
];

// ─── Sound effects ─────────────────────────────────────────────────────────────
function playBeep(freq: number, dur: number, type: OscillatorType = "square") {
  try {
    const ctx = new (window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + dur);
  } catch { /* blocked */ }
}
function playSendSound()  { playBeep(800, 0.08, "square"); }
function playErrorSound() { playBeep(220, 0.15, "sawtooth"); setTimeout(() => playBeep(180, 0.2, "sawtooth"), 160); }
function playKonamiSound()  { [523,587,659,698,784].forEach((f,i) => setTimeout(() => playBeep(f, 0.12, "square"), i*80)); }

// ─── Retro Progress Bar ────────────────────────────────────────────────────────
function RetroProgressBar({ onCancel }: { onCancel: () => void }) {
  const [blocks, setBlocks] = useState(0);
  const total = 20;
  useEffect(() => {
    const t = setInterval(() => setBlocks(b => b >= total ? 0 : b + 1), 120);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"6px", padding:"6px" }}>
      <div style={{ textAlign:"center", fontSize:"11px", fontWeight:"bold", color:"#000080" }}>
        🔄 Dialing into mainframe...
      </div>
      <div style={{ background:"#c0c0c0", borderTop:"2px solid #808080", borderLeft:"2px solid #808080",
        borderRight:"2px solid #ffffff", borderBottom:"2px solid #ffffff", padding:"2px",
        display:"flex", gap:"1px", height:"18px" }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{ flex:1, background: i < blocks ? "#000080" : "#c0c0c0" }} />
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"center" }}>
        <button onClick={onCancel} style={win98Btn}>Cancel</button>
      </div>
    </div>
  );
}

// ─── Win98 Button ─────────────────────────────────────────────────────────────
const win98Btn: React.CSSProperties = {
  fontFamily:"inherit", fontSize:"11px", padding:"4px 16px",
  background:"#c0c0c0", color:"#000",
  borderTop:"2px solid #ffffff", borderLeft:"2px solid #ffffff",
  borderRight:"2px solid #808080", borderBottom:"2px solid #808080",
  cursor:"default", minWidth:"75px",
};

// ─── Illegal Operation Modal ──────────────────────────────────────────────────
function IllegalOpModal({ error, onClose }: { error: string; onClose: () => void }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.4)",
      display:"flex", alignItems:"center", justifyContent:"center", zIndex:9999,
    }}>
      <div className="window" style={{ width:"420px", maxWidth:"95vw" }}>
        {/* Title bar */}
        <div className="win98-titlebar">
          <div className="win98-titlebar-text">
            <span>⛔</span><span>Internet Troubleshooter.exe</span>
          </div>
          <div style={{ display:"flex", gap:"2px" }}>
            <button className="win98-btn-ctrl" onClick={onClose} title="Close">✕</button>
          </div>
        </div>

        {/* White header */}
        <div style={{ background:"#ffffff", padding:"10px 14px", borderBottom:"1px solid #808080",
          fontSize:"11px", fontWeight:"bold" }}>
          This program has performed an illegal operation and will be shut down.
        </div>

        {/* Grey body */}
        <div style={{ background:"#c0c0c0", padding:"14px" }}>
          <div style={{ display:"flex", gap:"12px", alignItems:"flex-start", marginBottom:"12px" }}>
            {/* Red stop icon */}
            <div style={{ fontSize:"36px", lineHeight:1, flexShrink:0 }}>🛑</div>
            <div style={{ fontSize:"11px", lineHeight:"1.6" }}>
              <strong>TROUBLESHOOTER</strong> caused an error in{" "}
              <strong>GEMINI.DLL</strong>
              <br /><br />
              The instruction at <code>0x00000000</code> referenced memory at{" "}
              <code>0xFFFFFFFF</code>. The memory could not be{" "}
              <code>&apos;read&apos;</code>.
              <br /><br />
              Click OK to terminate the program, or click CANCEL to debug.
            </div>
          </div>

          {/* Expanded details */}
          {expanded && (
            <div style={{ background:"#ffffff", border:"2px solid #808080",
              borderTop:"2px solid #808080", borderLeft:"2px solid #808080",
              borderRight:"2px solid #ffffff", borderBottom:"2px solid #ffffff",
              padding:"6px", fontSize:"10px", fontFamily:"monospace",
              marginBottom:"10px", whiteSpace:"pre-wrap", wordBreak:"break-all",
              maxHeight:"100px", overflowY:"auto" }}>
              {"TROUBLESHOOTER caused a General Protection Fault\r\n"}
              {"in module GEMINI.DLL at 0000:00000000\r\n"}
              {"EAX=00000000 CS=0167 EIP=BFF9B3A8 EFLGS=00000246\r\n"}
              {"EBX=00000000 SS=016F ESP=0063FDE0 EBP=0063FE14\r\n"}
              {"ECX=00000000 DS=016F ESI=00000000 FS=0000\r\n"}
              {"EDX=00000000 ES=016F EDI=00000000 GS=0000\r\n\r\n"}
              {"Error details:\r\n"}{error}
            </div>
          )}

          {/* Buttons */}
          <div style={{ display:"flex", justifyContent:"flex-end", gap:"6px" }}>
            <button onClick={() => setExpanded(e => !e)} style={win98Btn}>
              {expanded ? "Details <<" : "Details >>"}
            </button>
            <button onClick={onClose} style={{ ...win98Btn, fontWeight:"bold" }}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Developer Mode Easter Egg Modal ─────────────────────────────────────────
function DevModeModal({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)",
      display:"flex", alignItems:"center", justifyContent:"center", zIndex:9999 }}>
      <div className="window" style={{ width:"380px", maxWidth:"95vw" }}>
        <div className="win98-titlebar">
          <div className="win98-titlebar-text"><span>🔓</span><span>Developer Mode Activated</span></div>
          <button className="win98-btn-ctrl" onClick={onClose}>✕</button>
        </div>
        <div style={{ background:"#c0c0c0", padding:"16px" }}>
          <div style={{ display:"flex", gap:"10px", alignItems:"flex-start", marginBottom:"14px" }}>
            <div style={{ fontSize:"32px", lineHeight:1 }}>👾</div>
            <div style={{ fontSize:"11px", lineHeight:"1.7" }}>
              <strong>CHEAT CODE ACCEPTED!</strong>
              <br /><br />
              Welcome to Developer Mode, power user!<br />
              Secret features enabled:<br />
              ✓ Turbo Dial-Up (128K!)<br />
              ✓ Y2K Protection OFF<br />
              ✓ NetScape Navigator 5.0 Beta<br />
              ✓ Unlimited floppy disk writes<br />
              <br />
              <em style={{ color:"#808080" }}>© 1998 Chipsoft. For internal use only.</em>
            </div>
          </div>
          <div style={{ display:"flex", justifyContent:"flex-end" }}>
            <button onClick={onClose} style={{ ...win98Btn, fontWeight:"bold" }}>OK</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Wizard Screen ─────────────────────────────────────────────────────────────
function WizardScreen({ onFinish, isMobile }: { onFinish: () => void; isMobile: boolean }) {
  const [step, setStep] = useState(0);
  const cur    = WIZARD_STEPS[step];
  const isLast = step === WIZARD_STEPS.length - 1;

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
      <div style={{ flex:1, display:"flex", flexDirection: isMobile ? "column" : "row" }}>
        {/* Sidebar */}
        <div style={{
          width: isMobile ? "100%" : "160px",
          maxHeight: isMobile ? "80px" : undefined,
          background:"linear-gradient(to bottom, #000080, #1084d0)",
          display:"flex", flexDirection: isMobile ? "row" : "column",
          alignItems:"center", justifyContent:"center",
          padding: isMobile ? "8px 12px" : "16px 8px", flexShrink:0, gap:"8px",
        }}>
          <div style={{ fontSize: isMobile ? "28px" : "48px", lineHeight:1 }}>{cur.icon}</div>
          {!isMobile && (
            <div style={{ color:"white", fontSize:"10px", textAlign:"center", lineHeight:"1.4" }}>
              Internet<br />Troubleshooter<br />Wizard 1.0
              <div style={{ color:"#aad4ff", fontSize:"9px", marginTop:"6px" }}>© 1998 Chipsoft</div>
            </div>
          )}
          {isMobile && (
            <div style={{ color:"white", fontSize:"10px", fontWeight:"bold" }}>
              Internet Troubleshooter Wizard
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", padding:"14px",
          background:"#ffffff", borderLeft: isMobile ? "none" : "2px solid #808080",
          borderTop: isMobile ? "2px solid #808080" : "none" }}>
          <div style={{ borderBottom:"1px solid #c0c0c0", paddingBottom:"8px", marginBottom:"10px",
            fontWeight:"bold", fontSize:"12px" }}>
            {cur.title}
          </div>
          <div style={{ fontSize:"11px", lineHeight:"1.6", whiteSpace:"pre-line", flex:1 }}>
            {cur.body}
          </div>
          <div style={{ display:"flex", gap:"6px", marginTop:"12px" }}>
            {WIZARD_STEPS.map((_, i) => (
              <div key={i} style={{ width:"8px", height:"8px", borderRadius:"50%",
                background: i===step ? "#000080" : "#c0c0c0", border:"1px solid #808080" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ background:"#c0c0c0", borderTop:"1px solid #808080",
        padding: isMobile ? "10px" : "8px 12px",
        display:"flex", justifyContent:"flex-end", gap:"6px" }}>
        <button style={{ ...win98Btn, minHeight: isMobile ? "44px" : undefined }}
          disabled={step===0} onClick={() => setStep(s => Math.max(0, s-1))}>
          &lt; Back
        </button>
        {isLast
          ? <button style={{ ...win98Btn, fontWeight:"bold", minHeight: isMobile ? "44px" : undefined }}
              onClick={onFinish}>Finish</button>
          : <button style={{ ...win98Btn, minHeight: isMobile ? "44px" : undefined }}
              onClick={() => setStep(s => s+1)}>Next &gt;</button>
        }
        <button style={{ ...win98Btn, minHeight: isMobile ? "44px" : undefined }} onClick={onFinish}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [screen,     setScreen]     = useState<Screen>("wizard");
  const [messages,   setMessages]   = useState<Message[]>([]);
  const [input,      setInput]      = useState("");
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState<string | null>(null);
  const [modal,      setModal]      = useState<Modal>(null);
  const [statusText, setStatusText] = useState("Ready");
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [isMobile,   setIsMobile]   = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const idRef          = useRef(0);
  const abortRef       = useRef<AbortController | null>(null);
  const konamiRef      = useRef<string[]>([]);

  // ── Detect mobile ──────────────────────────────────────────────────────────
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ── Konami code listener ───────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => {
      konamiRef.current = [...konamiRef.current, e.key].slice(-KONAMI.length);
      if (konamiRef.current.join(",") === KONAMI.join(",")) {
        playKonamiSound();
        setModal("devmode");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // ── Auto-scroll ────────────────────────────────────────────────────────────
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages, loading]);

  // ── When error appears, show illegal-op modal ──────────────────────────────
  useEffect(() => {
    if (error) { playErrorSound(); setModal("error"); }
  }, [error]);

  const handleFinishWizard = useCallback(() => {
    setScreen("chat");
    setMessages([{
      id: idRef.current++, role:"assistant",
      text:"Greetings, cyberspace traveller! I'm Chip, your Windows 98-certified tech support agent. Surfing the information superhighway today? What programming dilemma can I solve for you? 💾",
      timestamp: getTimestamp(),
    }]);
  }, []);

  const handleCancel = useCallback(() => {
    abortRef.current?.abort();
    setLoading(false);
    setStatusText("Cancelled");
    setTimeout(() => setStatusText("Ready"), 1500);
  }, []);

  // ── Easter egg: detect "konami" typed in chat ──────────────────────────────
  const checkEasterEgg = useCallback((text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("konami") || lower.includes("up up down down")) {
      playKonamiSound();
      setModal("devmode");
      return true;
    }
    return false;
  }, []);

  const handleSend = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    playSendSound();

    // Easter egg check
    if (checkEasterEgg(trimmed)) { setInput(""); return; }

    const userMsg: Message = { id: idRef.current++, role:"user", text: trimmed, timestamp: getTimestamp() };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);
    setStatusText("Dialing into mainframe...");

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          messages: nextMessages.map(m => ({ role: m.role, content: m.text })),
        }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error ?? "Unknown error");

      setMessages(prev => [...prev, {
        id: idRef.current++, role:"assistant", text: data.content, timestamp: getTimestamp(),
      }]);
      setStatusText("Ready");
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") {
        setStatusText("Cancelled");
      } else {
        const msg = err instanceof Error ? err.message : "Connection lost. Please redial.";
        setError(msg);
        setStatusText("Error — TROUBLESHOOTER.EXE");
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }, [input, loading, messages, checkEasterEgg]);

  // ── Keyboard: send on Enter ────────────────────────────────────────────────
  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e as unknown as FormEvent);
    }
  }, [handleSend]);

  const totalMessages = messages.length;

  // ── Shared input row ───────────────────────────────────────────────────────
  const inputRow = (
    <form onSubmit={handleSend} style={{ display:"flex", gap:"6px", alignItems:"center",
      ...(isMobile ? { padding:"6px 8px", background:"#c0c0c0",
        borderTop:"2px solid #808080", position:"sticky", bottom:0 } : {}) }}>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={loading ? "Waiting for Chip..." : "Ask Chip about React, Python, JS..."}
        disabled={loading}
        style={{
          fontFamily:"inherit", fontSize:"11px",
          padding: isMobile ? "10px 8px" : "4px 6px",
          minHeight: isMobile ? "44px" : undefined,
          flex:1,
          background: loading ? "#e0e0e0" : "#ffffff", color:"#000",
          borderTop:"2px solid #808080", borderLeft:"2px solid #808080",
          borderRight:"2px solid #ffffff", borderBottom:"2px solid #ffffff",
          outline:"none", opacity: loading ? 0.6 : 1,
        }}
        autoComplete="off"
      />
      <button type="submit" disabled={loading} style={{
        ...win98Btn,
        padding: isMobile ? "10px 20px" : "4px 16px",
        minHeight: isMobile ? "44px" : undefined,
        // Sunken / pressed appearance while loading
        ...(loading ? {
          borderTop: "2px solid #808080",
          borderLeft: "2px solid #808080",
          borderRight: "2px solid #ffffff",
          borderBottom: "2px solid #ffffff",
          paddingTop: isMobile ? "11px" : "5px",
          paddingLeft: isMobile ? "21px" : "17px",
          color: "#808080",
        } : {}),
      }}>Send</button>
    </form>
  );

  return (
    <main style={{ display:"flex", alignItems:"center", justifyContent:"center",
      minHeight:"100vh", padding: isMobile ? "0" : "16px" }}>

      {/* ── Modals ──────────────────────────────────────────────────────────── */}
      {modal === "error" && error && (
        <IllegalOpModal error={error} onClose={() => { setModal(null); setError(null); setStatusText("Ready"); }} />
      )}
      {modal === "devmode" && (
        <DevModeModal onClose={() => setModal(null)} />
      )}

      {/* ── Main Window ────────────────────────────────────────────────────── */}
      <div className="window" style={{
        width:"100%", maxWidth: isMobile ? "100vw" : "672px",
        minHeight: isMobile ? "100dvh" : "580px",
        display:"flex", flexDirection:"column",
        ...(isMobile ? { borderRadius:0, border:"none" } : {}),
      }}>
        {/* Title Bar */}
        <div className="win98-titlebar">
          <div className="win98-titlebar-text">
            <span>🖥️</span>
            <span>{isMobile ? "Troubleshooter CE" : "Internet Troubleshooter.exe"}</span>
          </div>
          <div style={{ display:"flex", gap:"2px" }}>
            <button className="win98-btn-ctrl" title="Minimize">_</button>
            <button className="win98-btn-ctrl" title="Maximize">□</button>
            <button className="win98-btn-ctrl" title="Close" style={{ fontWeight:"bold" }}>✕</button>
          </div>
        </div>

        {/* Menu Bar — hamburger on mobile */}
        {isMobile ? (
          <div style={{ background:"#c0c0c0", borderBottom:"1px solid #808080", position:"relative" }}>
            <button
              onClick={() => setMenuOpen(o => !o)}
              style={{ ...win98Btn, padding:"4px 10px", minWidth:"auto", border:"none",
                background:"transparent", fontSize:"16px" }}
            >
              ☰
            </button>
            {menuOpen && (
              <div style={{ position:"absolute", top:"100%", left:0, zIndex:100,
                background:"#c0c0c0", border:"2px solid #808080",
                borderTop:"2px solid #ffffff", borderLeft:"2px solid #ffffff",
                minWidth:"120px" }}>
                {["File","Edit","View","Help"].map(item => (
                  <div key={item} onClick={() => setMenuOpen(false)}
                    style={{ padding:"6px 16px", fontSize:"12px", cursor:"default" }}
                    onMouseEnter={e => (e.currentTarget.style.background="#000080", e.currentTarget.style.color="#fff")}
                    onMouseLeave={e => (e.currentTarget.style.background="transparent", e.currentTarget.style.color="#000")}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div style={{ display:"flex", background:"#c0c0c0", borderBottom:"1px solid #808080" }}>
            {["File","Edit","View","Help"].map(item => (
              <button key={item} style={{ fontFamily:"inherit", fontSize:"11px",
                background:"transparent", border:"none", cursor:"default",
                padding:"2px 12px" }}
                onMouseEnter={e => { e.currentTarget.style.background="#000080"; e.currentTarget.style.color="#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#000"; }}>
                {item}
              </button>
            ))}
          </div>
        )}

        {/* Body */}
        {screen === "wizard" ? (
          <WizardScreen onFinish={handleFinishWizard} isMobile={isMobile} />
        ) : (
          <div style={{ flex:1, display:"flex", flexDirection:"column",
            background:"#c0c0c0", padding: isMobile ? "6px" : "10px",
            gap: isMobile ? "6px" : "10px",
            ...(isMobile ? { overflow:"hidden" } : {}) }}>

            {/* Chat area */}
            <div className="chat-scroll" style={{
              flex:1, overflowY:"auto", padding:"6px",
              display:"flex", flexDirection:"column", gap:"8px",
              background:"#ffffff",
              borderTop:"2px solid #808080", borderLeft:"2px solid #808080",
              borderRight:"2px solid #ffffff", borderBottom:"2px solid #ffffff",
              ...(isMobile
                ? { minHeight:0, maxHeight:"none" }
                : { minHeight:"380px", maxHeight:"380px" }),
            }}>
              {messages.map(msg => (
                <div key={msg.id} style={{
                  display:"flex", flexDirection:"column",
                  alignItems: msg.role==="user" ? "flex-end" : "flex-start",
                  gap:"2px",
                }}>
                  {/* Message bubble row */}
                  <div style={{ display:"flex", alignItems:"flex-end", gap:"6px" }}>
                    {msg.role==="assistant" && (
                      <div style={{ fontSize: isMobile ? "20px" : "22px", lineHeight:1, flexShrink:0 }} title="Chip">📎</div>
                    )}
                    <div className={msg.role==="user" ? "msg-user" : "msg-bot"}
                      style={{ maxWidth: isMobile ? "82%" : "70%", fontSize: isMobile ? "13px" : "11px" }}>
                      {msg.text}
                    </div>
                    {msg.role==="user" && (
                      <div style={{ fontSize: isMobile ? "16px" : "18px", lineHeight:1, flexShrink:0 }}>👤</div>
                    )}
                  </div>
                  {/* Timestamp */}
                  <div style={{
                    fontSize:"9px", color:"#808080",
                    paddingLeft: msg.role==="assistant" ? "30px" : "0",
                    paddingRight: msg.role==="user" ? "26px" : "0",
                    fontStyle:"italic",
                  }}>
                    Sent via Dial-Up at {msg.timestamp}
                  </div>
                </div>
              ))}

              {/* Win98 blinking cursor typing indicator */}
              {loading && (
                <div style={{ display:"flex", alignItems:"flex-start", gap:"6px" }}>
                  <div style={{ fontSize:"22px", lineHeight:1, flexShrink:0 }}>📎</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:"4px" }}>
                    <div className="msg-bot" style={{ padding:"5px 10px", display:"flex", alignItems:"center", gap:"6px" }}>
                      <span style={{ fontSize:"11px", fontStyle:"italic", color:"#404040" }}>Chip is typing</span>
                      <span className="win98-cursor" />
                    </div>
                    <div style={{ paddingLeft:"4px" }}>
                      <RetroProgressBar onCancel={handleCancel} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Desktop input row (mobile one is sticky, rendered outside scroll area) */}
            {!isMobile && inputRow}
          </div>
        )}

        {/* Mobile sticky input — outside the scrollable area */}
        {screen === "chat" && isMobile && inputRow}

        {/* Status Bar */}
        <div className="win98-statusbar">
          <div className="win98-statusbar-cell" style={{ overflow:"hidden", textOverflow:"ellipsis" }}>
            {statusText}
          </div>
          <div className="win98-statusbar-cell" style={{ flex:"0 0 auto", minWidth:"70px" }}>
            {totalMessages} msg(s)
          </div>
          <div className="win98-statusbar-cell" style={{ flex:"0 0 auto", minWidth:"100px" }}>
            📶 {loading ? "Connecting..." : "Dial-Up 56K"}
          </div>
        </div>
      </div>
    </main>
  );
}
