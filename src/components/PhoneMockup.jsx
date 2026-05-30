import React from "react";
import { useEffect, useState } from "react";


function StatusBar() {
    const [time, setTime] = useState("");

useEffect(() => {
  const updateTime = () => {
    const now = new Date();

    const formatted = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, 
    });

    setTime(formatted);
  };

  updateTime();

  const interval = setInterval(updateTime, 1000);

  return () => clearInterval(interval);
}, []);

  return (
    <div style={{
      position: "absolute",
      top: 0, left: 0, right: 0,
      height: 48,
      display: "flex",
      alignItems: "center",
      paddingTop: 10,
      paddingLeft: 24,
      paddingRight: 20,
      zIndex: 45,
      fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
    }}>
      {/* Time */}
      <span style={{ fontSize: 13, fontWeight: 700, color: "#111827", letterSpacing: -0.3 }}>
        {time}
      </span>

      <div style={{ flex: 1 }} />

      {/* Right icons */}
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>

        {/* WiFi */}
        <svg width="15" height="12" viewBox="0 0 15 12" fill="none">
          <circle cx="7.5" cy="10.5" r="1.3" fill="#111827" />
          <path d="M4.2 7.5a4.7 4.7 0 0 1 6.6 0"    stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M1.5 4.8a8.5 8.5 0 0 1 12 0"     stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />
        </svg>

        {/* Battery */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{
            width: 25, height: 12,
            border: "1.5px solid #374151",
            borderRadius: 4,
            padding: 2,
          }}>
            <div style={{
              width: "76%", height: "100%",
              background: "#111827",
              borderRadius: 2,
            }} />
          </div>
          <div style={{
            width: 2, height: 5,
            background: "#374151",
            borderRadius: "0 1.5px 1.5px 0",
            marginLeft: 1,
          }} />
        </div>
      </div>
    </div>
  );
}

export default function PhoneMockup({ children }) {
  /* ── Frame constants ── */
  const W           = 272;
  const H           = 558;
  const RADIUS      = 52;
  const BORDER      = 10;          // frame thickness
  const SCREEN_R    = RADIUS - BORDER + 2;
  const BTN_W       = 4;
  const BTN_COLOR   = "linear-gradient(to bottom, #3d3d3f, #2a2a2c, #3d3d3f)";

  const leftBtn  = (top, height) => ({
    position: "absolute",
    left: -BTN_W,            // flush: right edge = frame's left outer edge (x=0)
    top,
    width: BTN_W,
    height,
    background: BTN_COLOR,
    borderRadius: "3px 0 0 3px",
    zIndex: 5,
  });

  const rightBtn = (top, height) => ({
    position: "absolute",
    right: -BTN_W,
    top,
    width: BTN_W,
    height,
    background: "linear-gradient(to bottom, #3d3d3f, #2a2a2c, #3d3d3f)",
    borderRadius: "0 3px 3px 0",
    zIndex: 5,
  });

  return (
    <div style={{ position: "relative", width: W, height: H }}>

      {/* ── Diffuse violet glow beneath ── */}
      <div style={{
        position: "absolute",
        bottom: -30,
        left: "50%",
        transform: "translateX(-50%)",
        width: 240,
        height: 60,
        background: "radial-gradient(ellipse, rgba(139,92,246,0.22) 0%, transparent 72%)",
        filter: "blur(18px)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      {/* ── Phone frame (metallic titanium gradient) ── */}
      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: RADIUS,
        background: "linear-gradient(155deg, #56565a 0%, #1c1c1e 28%, #28282c 55%, #56565a 100%)",
        boxShadow: [
          "inset 0 1px 0 rgba(255,255,255,0.18)",   // top rim highlight
          "inset 0 -1px 0 rgba(0,0,0,0.5)",          // bottom rim shadow
          "0 2px 4px rgba(0,0,0,0.12)",              // frame edge drop
          "0 24px 20px -12px rgba(0,0,0,0.38)",     // main drop shadow
          "0 8px 20px -6px rgba(0,0,0,0.22)",       // mid shadow
        ].join(", "),
        padding: BORDER,
        zIndex: 1,
      }}>

        {/* ── Bezel inner edge ── */}
        <div style={{
          position: "absolute",
          inset: BORDER,
          borderRadius: SCREEN_R,
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.55)",
          pointerEvents: "none",
          zIndex: 10,
        }} />

        {/* ── Screen ── */}
        <div style={{
          width: "100%",
          height: "100%",
          borderRadius: SCREEN_R,
          overflow: "hidden",
          background: "#f8f8fc",
          position: "relative",
        }}>

          {/* Dynamic Island */}
          <div style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            width: 90,
            height: 26,
            background: "#080808",
            borderRadius: 20,
            zIndex: 50,
            boxShadow: "0 1px 6px rgba(0,0,0,0.4)",
          }} />

          {/* Status bar */}
          <StatusBar />

          {/* App content */}
          <div style={{
            position: "absolute",
            top: 48, left: 0, right: 0, bottom: 0,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}>
            {children}
          </div>

          {/* Home indicator */}
          <div style={{
            position: "absolute",
            bottom: 8,
            left: "50%",
            transform: "translateX(-50%)",
            width: 100,
            height: 4,
            background: "rgba(0,0,0,0.18)",
            borderRadius: 10,
            zIndex: 20,
          }} />

        </div>
      </div>

      {/* ── Left side buttons ── */}
      {/* Mute/action button */}
      <div style={leftBtn(106, 34)} />
      {/* Volume up */}
      <div style={leftBtn(154, 56)} />
      {/* Volume down */}
      <div style={leftBtn(222, 56)} />

      {/* ── Right: Power ── */}
      <div style={rightBtn(178, 76)} />

    </div>
  );
}