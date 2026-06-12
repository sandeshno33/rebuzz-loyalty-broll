/**
 * REBUZZ LOYALTY DEMO — Remotion Source
 * 9:16 · 1080×1920 · 10 seconds (300 frames @ 30fps)
 *
 * HOW TO RUN IN ANTIGRAVITY / REMOTION STUDIO:
 *   1. npm install remotion @remotion/player
 *   2. Drop this file into your compositions folder
 *   3. Register it in Root.jsx:
 *        <Composition id="RebuzzDemo" component={RebuzzDemo}
 *          width={1080} height={1920} fps={30} durationInFrames={300} />
 *
 * ADJUSTABLE CONSTANTS — tweak these first:
 */

// ─── TIMING (in frames @ 30fps) ───────────────────────────────────────────────
const SCENE_1_START = 0;    // "Update Loyalty Point" screen
const SCENE_2_START = 240;  // "Payment Method" with redeem toggle
const SCENE_3_START = 480;  // "Cash Payment" confirm screen
const TOTAL_FRAMES = 720;   // 24 seconds (8s per scene)

// ─── BRAND ────────────────────────────────────────────────────────────────────
const BRAND_ORANGE = "#ff6600";
const BRAND_DARK = "#1a1a1a";
const BRAND_LIGHT = "#ffffff";
const SUCCESS_GREEN = "#22c55e";
const REDEEM_PURPLE = "#9333ea";

// ─── VOICEOVER CAPTIONS ───────────────────────────────────────────────────────
const CAPTIONS = [
  { start: 0, end: 240, text: "Set a credit percentage — spend Rs. 1000 at 10%, earn 100 Buzz Points instantly." },
  { start: 240, end: 480, text: "At checkout, enable Redeem Points — 1 point equals Rs. 1 off their bill." },
  { start: 480, end: 720, text: "You set a minimum points requirement — so customers only redeem once they've earned enough." },
];

// ─── IMPORTS ──────────────────────────────────────────────────────────────────
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  staticFile,
  Img,
  Audio,
} from "remotion";

// ─── LOCAL SFX (downloaded to public/sfx/) ────────────────────────────────────
const SFX_WHOOSH = staticFile("sfx/whoosh.wav");
const SFX_DING = staticFile("sfx/ding.wav");
const SFX_SWITCH = staticFile("sfx/switch.wav");
const SFX_CLICK = staticFile("sfx/mouse-click.wav");


// ─── UTILS ────────────────────────────────────────────────────────────────────
const easeOut = (f) => interpolate(f, [0, 1], [0, 1], {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
});

function useFadeSlide(frame, startFrame, duration = 20) {
  const progress = interpolate(frame - startFrame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
  };
}

function useSpringIn(frame, startFrame, config = { damping: 18, stiffness: 120 }) {
  const fps = useVideoConfig().fps;
  return spring({ frame: frame - startFrame, fps, config });
}

// ─── PHONE SHELL — Realistic iPhone 15 Pro Mockup ─────────────────────────────
function PhoneShell({ children, overlay }) {
  const FRAME_W = 370;
  const FRAME_H = 750;
  const BEZEL = 10;
  const SCREEN_RADIUS = 42;
  const OUTER_RADIUS = 50;

  return (
    <div style={{
      position: "relative",
      width: FRAME_W,
      height: FRAME_H,
    }}>
      {/* ── Side buttons (left) ── */}
      {/* Silent / Action button */}
      <div style={{
        position: "absolute",
        left: -3,
        top: 100,
        width: 3,
        height: 24,
        borderRadius: "3px 0 0 3px",
        background: "linear-gradient(180deg, #8a8a8e 0%, #6e6e72 50%, #58585c 100%)",
        boxShadow: "-1px 0 2px rgba(0,0,0,0.3)",
      }} />
      {/* Volume Up */}
      <div style={{
        position: "absolute",
        left: -3,
        top: 150,
        width: 3,
        height: 42,
        borderRadius: "3px 0 0 3px",
        background: "linear-gradient(180deg, #8a8a8e 0%, #6e6e72 50%, #58585c 100%)",
        boxShadow: "-1px 0 2px rgba(0,0,0,0.3)",
      }} />
      {/* Volume Down */}
      <div style={{
        position: "absolute",
        left: -3,
        top: 202,
        width: 3,
        height: 42,
        borderRadius: "3px 0 0 3px",
        background: "linear-gradient(180deg, #8a8a8e 0%, #6e6e72 50%, #58585c 100%)",
        boxShadow: "-1px 0 2px rgba(0,0,0,0.3)",
      }} />

      {/* ── Side button (right) — Power ── */}
      <div style={{
        position: "absolute",
        right: -3,
        top: 168,
        width: 3,
        height: 60,
        borderRadius: "0 3px 3px 0",
        background: "linear-gradient(180deg, #8a8a8e 0%, #6e6e72 50%, #58585c 100%)",
        boxShadow: "1px 0 2px rgba(0,0,0,0.3)",
      }} />

      {/* ── Outer titanium frame ── */}
      <div style={{
        width: FRAME_W,
        height: FRAME_H,
        borderRadius: OUTER_RADIUS,
        background: "linear-gradient(145deg, #9d9da1 0%, #78787c 30%, #6e6e72 50%, #84848a 70%, #a0a0a4 100%)",
        boxShadow: `
          0 50px 140px rgba(0,0,0,0.55),
          0 20px 60px rgba(0,0,0,0.35),
          0 0 0 1px rgba(255,255,255,0.15),
          inset 0 1px 0 rgba(255,255,255,0.3),
          inset 0 -1px 0 rgba(0,0,0,0.2)
        `,
        padding: BEZEL,
        position: "relative",
      }}>
        {/* ── Inner bezel ring ── */}
        <div style={{
          width: "100%",
          height: "100%",
          borderRadius: SCREEN_RADIUS + 2,
          background: "#000",
          boxShadow: "inset 0 0 3px 1px rgba(0,0,0,0.8)",
          padding: 2,
          position: "relative",
          overflow: "hidden",
        }}>
          {/* ── Screen area ── */}
          <div style={{
            width: "100%",
            height: "100%",
            borderRadius: SCREEN_RADIUS,
            overflow: "hidden",
            position: "relative",
            background: "#fff",
            display: "flex",
            flexDirection: "column",
          }}>

            {/* ── iOS Status Bar ── */}
            <div style={{
              height: 48,
              background: "#f8f8f8",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "0 24px 6px 24px",
              fontSize: 12,
              color: "#1c1c1e",
              fontFamily: "-apple-system, 'SF Pro Text', 'Helvetica Neue', sans-serif",
              flexShrink: 0,
              position: "relative",
              zIndex: 5,
            }}>
              {/* Time (left) */}
              <span style={{
                fontWeight: 700,
                fontSize: 14,
                letterSpacing: 0.3,
                width: 60,
              }}>3:09</span>

              {/* Dynamic Island (center) */}
              <div style={{
                position: "absolute",
                top: 10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 100,
                height: 28,
                borderRadius: 20,
                background: "#000",
                zIndex: 10,
                boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
              }}>
                {/* Front camera lens */}
                <div style={{
                  position: "absolute",
                  right: 18,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, #1a1a2e 30%, #0d0d14 60%, #2a2a3e 100%)",
                  boxShadow: "0 0 0 1.5px #111, 0 0 4px rgba(50,50,80,0.5)",
                }} />
              </div>

              {/* Status icons (right) */}
              <div style={{ display: "flex", gap: 5, alignItems: "center", justifyContent: "flex-end", width: 60 }}>
                {/* Signal bars */}
                <svg width="14" height="10" viewBox="0 0 14 10">
                  <rect x="0" y="6" width="2.5" height="4" rx="0.5" fill="#1c1c1e" />
                  <rect x="3.5" y="4" width="2.5" height="6" rx="0.5" fill="#1c1c1e" />
                  <rect x="7" y="2" width="2.5" height="8" rx="0.5" fill="#1c1c1e" />
                  <rect x="10.5" y="0" width="2.5" height="10" rx="0.5" fill="#1c1c1e" />
                </svg>
                {/* WiFi */}
                <svg width="12" height="10" viewBox="0 0 12 10">
                  <path d="M6 9.5 C6 9.5 5.2 8 6 8 C6.8 8 6 9.5 6 9.5Z" fill="#1c1c1e" />
                  <path d="M3.5 6.5 C4.5 5 7.5 5 8.5 6.5" stroke="#1c1c1e" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  <path d="M1.5 4 C3.5 1.5 8.5 1.5 10.5 4" stroke="#1c1c1e" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                </svg>
                {/* Battery */}
                <svg width="22" height="10" viewBox="0 0 22 10">
                  <rect x="0" y="0.5" width="18" height="9" rx="2" stroke="#1c1c1e" strokeWidth="1" fill="none" />
                  <rect x="1.5" y="2" width="13" height="6" rx="1" fill={SUCCESS_GREEN} />
                  <rect x="18.5" y="3" width="2" height="4" rx="1" fill="#1c1c1e" />
                </svg>
              </div>
            </div>

            {/* ── App content ── */}
            <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              {children}
            </div>

            {/* ── Transition overlays (clipped to screen) ── */}
            {overlay}

            {/* ── Home indicator bar ── */}
            <div style={{
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: "#f2f2f2",
            }}>
              <div style={{
                width: 100,
                height: 4,
                borderRadius: 3,
                background: "#c7c7cc",
              }} />
            </div>
          </div>

          {/* ── Glass reflection overlay ── */}
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: SCREEN_RADIUS,
            background: "linear-gradient(165deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 25%, transparent 50%)",
            pointerEvents: "none",
            zIndex: 20,
          }} />
        </div>

        {/* ── Bottom speaker / mic grille ── */}
        <div style={{
          position: "absolute",
          bottom: 3,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 3,
          zIndex: 5,
        }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={`speaker-${i}`} style={{
              width: 2.5,
              height: 2.5,
              borderRadius: "50%",
              background: "#58585c",
              boxShadow: "inset 0 0.5px 1px rgba(0,0,0,0.5)",
            }} />
          ))}
        </div>

        {/* ── Lightning / USB-C port ── */}
        <div style={{
          position: "absolute",
          bottom: 1,
          left: "50%",
          transform: "translateX(-50%)",
          width: 18,
          height: 5,
          borderRadius: "0 0 4px 4px",
          background: "#58585c",
          boxShadow: "inset 0 1px 2px rgba(0,0,0,0.4)",
          marginTop: 1,
          opacity: 0,
        }} />
      </div>

      {/* ── Frame edge highlight (top) ── */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 30,
        right: 30,
        height: 1,
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
        borderRadius: 1,
        zIndex: 2,
      }} />
    </div>
  );
}

// ─── SCENE 1 — Update Loyalty Point ───────────────────────────────────────────
function Scene1({ frame }) {
  const localFrame = frame - SCENE_1_START;

  const headerSlide = useFadeSlide(frame, SCENE_1_START, 18);
  const field1Slide = useFadeSlide(frame, SCENE_1_START + 12, 18);
  const field2Slide = useFadeSlide(frame, SCENE_1_START + 22, 18);
  const field3Slide = useFadeSlide(frame, SCENE_1_START + 32, 18);
  const saveBtnScale = useSpringIn(frame, SCENE_1_START + 5);

  // Animate the credit % value from 1 → 10 over frames 20-60
  const creditValue = Math.round(interpolate(localFrame, [20, 60], [1, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  const redeemValue = 100;
  const minPts = 1;

  return (
    <div style={{
      flex: 1,
      background: "#f2f2f2",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Nav bar */}
      <div style={{
        ...headerSlide,
        background: "#fff",
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #e8e8e8",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20, color: "#333" }}>‹</span>
          <span style={{ fontWeight: 700, fontSize: 17, fontFamily: "system-ui" }}>Update Loyalty Point</span>
        </div>
        <span style={{
          color: SUCCESS_GREEN, fontWeight: 700, fontSize: 15,
          transform: `scale(${saveBtnScale})`,
          display: "inline-block",
        }}>Save</span>
      </div>

      {/* Fields */}
      <div style={{ padding: "16px 14px", display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Credited Point by Percent" style={field1Slide}>
          <span style={{ color: localFrame > 20 ? BRAND_ORANGE : "#222", fontWeight: localFrame > 20 ? 700 : 400, fontSize: 17 }}>
            {creditValue}.0
          </span>
          {localFrame > 20 && localFrame < 65 && (
            <span style={{ marginLeft: 6, fontSize: 11, color: BRAND_ORANGE, fontWeight: 600 }}>← earn 100 pts per Rs.1000</span>
          )}
        </Field>

        <Field label="Redeemable Point by Percent" style={field2Slide}>
          <span style={{ fontSize: 17, color: "#222" }}>{redeemValue}.0</span>
        </Field>

        <Field label="Minimum Required Point" style={field3Slide}>
          <span style={{ fontSize: 17, color: "#222" }}>{minPts}.0</span>
        </Field>
      </div>
    </div>
  );
}

function Field({ label, children, style = {} }) {
  return (
    <div style={style}>
      <div style={{ fontSize: 13, color: "#444", marginBottom: 6, fontFamily: "system-ui", fontWeight: 500 }}>{label}</div>
      <div style={{
        background: "#fff",
        borderRadius: 10,
        padding: "13px 14px",
        display: "flex",
        alignItems: "center",
        boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
      }}>
        {children}
      </div>
    </div>
  );
}

// ─── SCENE 2 — Payment Method with Redeem Toggle ──────────────────────────────
function Scene2({ frame }) {
  const localFrame = frame - SCENE_2_START;

  // Toggle animates on at frame 20
  const toggleOn = localFrame > 20;
  const toggleX = interpolate(localFrame, [18, 30], [2, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const headerSlide = useFadeSlide(frame, SCENE_2_START, 16);
  const summarySlide = useFadeSlide(frame, SCENE_2_START + 5, 16);
  const discountSlide = useFadeSlide(frame, SCENE_2_START + 12, 16);
  const toggleSlide = useFadeSlide(frame, SCENE_2_START + 16, 16);
  const redeemBoxSlide = useFadeSlide(frame, SCENE_2_START + 22, 16);
  const paySlide = useFadeSlide(frame, SCENE_2_START + 28, 16);

  const redeemApplied = localFrame > 35;

  return (
    <div style={{ flex: 1, background: "#f2f2f2", display: "flex", flexDirection: "column" }}>
      <div style={{
        ...headerSlide,
        background: "#fff",
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        borderBottom: "1px solid #e8e8e8",
      }}>
        <span style={{ fontSize: 20, color: "#333" }}>‹</span>
        <span style={{ fontWeight: 700, fontSize: 17, fontFamily: "system-ui" }}>Payment Method</span>
      </div>

      <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Summary card */}
        <div style={{
          ...summarySlide,
          background: "#fff",
          borderRadius: 14,
          padding: "14px 16px",
          boxShadow: redeemApplied
            ? `0 0 0 2px ${BRAND_ORANGE}88, 0 4px 20px ${BRAND_ORANGE}33, 0 2px 10px rgba(0,0,0,0.07)`
            : "0 2px 10px rgba(0,0,0,0.07)",
          transition: "box-shadow 0.4s ease",
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 0" }}>
            {[["Discount", "Rs 0.00"], ["Subtotal", "Rs 400.00"], ["Tax", "Rs 0.00"], ["Total", redeemApplied ? "Rs 390.00" : "Rs 400.00"]].map(([k, v], i) => {
              const isTotal = i === 3;
              const totalHighlight = isTotal && redeemApplied;
              const totalScale = totalHighlight
                ? interpolate(localFrame, [35, 40, 45], [1, 1.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                : 1;
              return (
                <div key={i} style={{ textAlign: i % 2 === 0 ? "left" : "right" }}>
                  <div style={{ fontSize: 10, color: "#888", marginBottom: 2 }}>{k}</div>
                  <div style={{
                    fontWeight: 700,
                    fontSize: isTotal ? 15 : 13,
                    color: totalHighlight ? BRAND_ORANGE : "#111",
                    transform: `scale(${totalScale})`,
                    transformOrigin: i % 2 === 0 ? "left center" : "right center",
                    display: "inline-block",
                  }}>
                    {v}
                    {totalHighlight && (
                      <span style={{
                        fontSize: 9,
                        color: SUCCESS_GREEN,
                        marginLeft: 4,
                        fontWeight: 600,
                        opacity: interpolate(localFrame, [38, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                      }}>
                        ↓ Rs 10 saved
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {redeemApplied && (() => {
            const bannerProgress = interpolate(localFrame, [35, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div style={{
                marginTop: 10,
                background: `linear-gradient(135deg, #f3e8ff 0%, #ede0ff 100%)`,
                borderRadius: 8,
                padding: "6px 10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 11,
                color: REDEEM_PURPLE,
                fontWeight: 600,
                border: `1px solid ${REDEEM_PURPLE}33`,
                opacity: bannerProgress,
                transform: `translateY(${interpolate(bannerProgress, [0, 1], [8, 0])}px)`,
              }}>
                <span>🎁 Redeem Points Applied:</span>
                <span style={{
                  background: REDEEM_PURPLE,
                  color: "#fff",
                  borderRadius: 6,
                  padding: "2px 8px",
                  fontSize: 11,
                  fontWeight: 700,
                }}>-Rs 10.00</span>
              </div>
            );
          })()}
        </div>

        {/* Discount section */}
        <div style={{ ...discountSlide }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, fontFamily: "system-ui" }}>Discount</div>
          <div style={{ display: "flex", gap: 20, marginBottom: 12 }}>
            {["Percentage", "Amount"].map(label => (
              <label key={label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#333" }}>
                <div style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid #ccc", background: "#fff" }} />
                {label}
              </label>
            ))}
          </div>
        </div>

        {/* Enable Redeem toggle */}
        <div style={{
          ...toggleSlide,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 4,
        }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: "#222" }}>Enable Redeem Point</span>
          {/* Toggle switch */}
          <div style={{
            width: 44,
            height: 24,
            borderRadius: 12,
            background: toggleOn ? SUCCESS_GREEN : "#ccc",
            position: "relative",
            transition: "background 0.2s",
          }}>
            <div style={{
              position: "absolute",
              top: 2,
              left: toggleX,
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "#fff",
              boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
            }} />
          </div>
        </div>

        {/* Redeem input box */}
        {toggleOn && (
          <div style={{ ...redeemBoxSlide }}>
            <div style={{
              background: "#f3f0ff",
              border: `1.5px solid ${REDEEM_PURPLE}`,
              borderRadius: 10,
              padding: "10px 12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: redeemApplied ? REDEEM_PURPLE : "#999" }}>
                {redeemApplied ? "10" : "enter redeem points"}
              </span>
              <span style={{ fontSize: 18 }}>🎁</span>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 4, fontSize: 10, color: "#888" }}>
              <span>Available Points: 25.00</span>
              <span>Redeem Limit (100%): 400.00</span>
            </div>
          </div>
        )}

        {/* Payment methods */}
        <div style={{ ...paySlide, display: "flex", flexDirection: "column", gap: 0 }}>
          {[
            { emoji: "💵", label: "Cash", active: true },
            { emoji: "💳", label: "Card", active: false },
            { emoji: "📱", label: "Qr Payment", active: false },
          ].map(({ emoji, label, active }) => (
            <div key={label} style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "13px 10px",
              background: active ? "#e8e8e8" : "transparent",
              borderRadius: active ? 10 : 0,
              borderBottom: "1px solid #e5e5e5",
            }}>
              <span style={{ fontSize: 16 }}>{emoji}</span>
              <span style={{ fontSize: 14, fontWeight: active ? 600 : 400, color: "#222" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SCENE 3 — Cash Payment Confirm ───────────────────────────────────────────
function Scene3({ frame }) {
  const localFrame = frame - SCENE_3_START;
  const headerSlide = useFadeSlide(frame, SCENE_3_START, 16);
  const cardSlide = useFadeSlide(frame, SCENE_3_START + 8, 16);
  const emailSlide = useFadeSlide(frame, SCENE_3_START + 18, 16);
  const btnScale = useSpringIn(frame, SCENE_3_START + 25, { damping: 14, stiffness: 140 });

  return (
    <div style={{ flex: 1, background: "#f2f2f2", display: "flex", flexDirection: "column" }}>
      <div style={{
        ...headerSlide,
        background: "#fff",
        padding: "14px 18px",
        fontWeight: 700,
        fontSize: 17,
        fontFamily: "system-ui",
        borderBottom: "1px solid #e8e8e8",
      }}>Cash Payment</div>

      <div style={{ padding: "16px 14px", display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Amount cards */}
        <div style={{ ...cardSlide, display: "flex", gap: 10 }}>
          {[["390.00", "Total Amount"], ["Rs0.00", "Change"]].map(([val, lbl]) => (
            <div key={lbl} style={{
              flex: 1,
              background: "#fff",
              borderRadius: 14,
              padding: "16px",
              textAlign: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
            }}>
              <div style={{ fontWeight: 800, fontSize: 20, color: "#111", marginBottom: 4 }}>{val}</div>
              <div style={{ fontSize: 11, color: "#888" }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Summary with redeem */}
        <div style={{
          ...cardSlide,
          background: "#fff",
          borderRadius: 14,
          padding: "14px 16px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 0" }}>
            {[["Discount", "Rs 0.00"], ["Subtotal", "Rs 400.00"], ["Taxes", "Rs 0.00"], ["Total", "Rs 390.00"]].map(([k, v], i) => (
              <div key={i} style={{ textAlign: i % 2 === 0 ? "left" : "right" }}>
                <div style={{ fontSize: 10, color: "#888", marginBottom: 2 }}>{k}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#111" }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, borderTop: "1px solid #f0f0f0", paddingTop: 10 }}>
            <div style={{ fontSize: 11, color: "#888", marginBottom: 2 }}>Redeem Points</div>
            <div style={{ fontWeight: 800, fontSize: 16, color: BRAND_ORANGE }}>Rs 10.00</div>
          </div>
        </div>

        {/* Email */}
        <div style={{
          ...emailSlide,
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "#fff",
          borderRadius: 10,
          padding: "12px 14px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <span style={{ fontSize: 16 }}>✉️</span>
          <span style={{ fontSize: 13, color: "#444" }}>mail@brandbuilder.com.np</span>
        </div>

        {/* CTA */}
        <div style={{
          transform: `scale(${btnScale})`,
          background: SUCCESS_GREEN,
          borderRadius: 14,
          padding: "16px",
          textAlign: "center",
          color: "#fff",
          fontWeight: 700,
          fontSize: 16,
          boxShadow: `0 8px 24px rgba(34,197,94,0.4)`,
        }}>
          Complete Payment
        </div>
      </div>
    </div>
  );
}


// ─── CALLOUT ──────────────────────────────────────────────────────────────────
function Callout({ frame, showAt, text, x, y, color = BRAND_ORANGE }) {
  const progress = useSpringIn(frame, showAt, { damping: 16, stiffness: 150 });
  const hide = frame > showAt + 55;
  const opacity = hide ? interpolate(frame, [showAt + 55, showAt + 70], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  if (frame < showAt) return null;
  return (
    <div style={{
      position: "absolute",
      top: y,
      left: "50%",
      opacity: opacity * progress,
      transform: `translate(-50%, 0) scale(${progress})`,
      background: color,
      color: "#fff",
      borderRadius: 20,
      padding: "7px 14px",
      fontSize: 16,
      fontWeight: 700,
      fontFamily: "system-ui",
      boxShadow: `0 4px 16px ${color}88`,
      whiteSpace: "nowrap",
      pointerEvents: "none",
      zIndex: 20,
    }}>
      {text}
    </div>
  );
}

// ─── SCENE TRANSITION — Polished sweep + zoom ────────────────────────────────
function SceneTransition({ frame, sceneStart }) {
  const DURATION = 20;
  const localFrame = frame - sceneStart;
  if (localFrame < -4 || localFrame > DURATION) return null;

  // Phase 1: orange sweep wipe slides across (frames -4 → 10)
  const sweepX = interpolate(localFrame, [-4, 10], [-110, 110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweepOpacity = interpolate(localFrame, [-4, 0, 8, 14], [0, 0.95, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2: soft blur overlay fades in then out
  const blurOpacity = interpolate(localFrame, [-2, 3, 8, 16], [0, 0.6, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blurAmount = interpolate(localFrame, [-2, 3, 8, 16], [0, 6, 6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 3: white flash at the peak
  const flashOpacity = interpolate(localFrame, [0, 3, 6], [0, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      {/* Blur overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        backdropFilter: `blur(${blurAmount}px)`,
        WebkitBackdropFilter: `blur(${blurAmount}px)`,
        background: `rgba(255,255,255,${blurOpacity * 0.3})`,
        opacity: blurOpacity > 0.01 ? 1 : 0,
        zIndex: 49,
        pointerEvents: "none",
      }} />

      {/* Orange sweep wipe */}
      <div style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        zIndex: 50,
        pointerEvents: "none",
        opacity: sweepOpacity,
      }}>
        <div style={{
          position: "absolute",
          top: -20,
          bottom: -20,
          width: "60%",
          left: `${sweepX}%`,
          background: `linear-gradient(105deg, transparent 0%, ${BRAND_ORANGE}dd 15%, ${BRAND_ORANGE} 50%, ${BRAND_ORANGE}dd 85%, transparent 100%)`,
          transform: "skewX(-12deg)",
          boxShadow: `0 0 60px ${BRAND_ORANGE}88, 0 0 120px ${BRAND_ORANGE}44`,
        }} />
      </div>

      {/* White flash at peak */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "#fff",
        opacity: flashOpacity,
        zIndex: 51,
        pointerEvents: "none",
      }} />
    </>
  );
}

// ─── BACKGROUND ───────────────────────────────────────────────────────────────
function Background({ frame }) {
  const hue = interpolate(frame, [0, TOTAL_FRAMES], [20, 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse at 30% 20%, #fff3e6 0%, #ffe0c0 40%, #ff6600 100%)`,
      zIndex: 0,
    }}>
      {/* Decorative circles */}
      <div style={{ position: "absolute", top: -120, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,102,0,0.12)" }} />
      <div style={{ position: "absolute", bottom: -60, left: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(255,102,0,0.08)" }} />
    </div>
  );
}

// ─── LOGO BADGE ───────────────────────────────────────────────────────────────
function LogoBadge({ frame }) {
  const scale = useSpringIn(frame, 5, { damping: 14, stiffness: 180 });
  return (
    <div style={{
      position: "absolute",
      top: 40,
      left: "50%",
      transform: `translateX(-50%) scale(${scale})`,
      zIndex: 10,
      textAlign: "center",
    }}>
      <div style={{
        background: "rgba(255,255,255,0.95)",
        borderRadius: 30,
        padding: "10px 36px",
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        boxShadow: `0 14px 50px rgba(255,102,0,0.4), 0 4px 20px rgba(0,0,0,0.1)`,
        backdropFilter: "blur(10px)",
      }}>
        <Img
          src={staticFile("logo .png")}
          style={{ width: 70, height: 70, objectFit: "contain" }}
        />
        <span style={{ color: BRAND_ORANGE, fontWeight: 900, fontSize: 40, letterSpacing: 3, fontFamily: "system-ui" }}>REBUZZ</span>
      </div>
    </div>
  );
}

// ─── MAIN COMPOSITION ─────────────────────────────────────────────────────────
export const RebuzzDemo = () => {
  const frame = useCurrentFrame();

  // Phone entrance
  const fps = useVideoConfig().fps;
  const phoneEntrance = spring({ frame, fps, config: { damping: 18, stiffness: 100 } });
  const phoneY = interpolate(phoneEntrance, [0, 1], [200, 0]);
  const phoneOpacity = interpolate(phoneEntrance, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Background frame={frame} />

      <LogoBadge frame={frame} />

      {/* Phone container — scaled 2x */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, calc(-50% + ${phoneY * 2}px)) scale(2)`,
        opacity: phoneOpacity,
        zIndex: 5,
      }}>
        <PhoneShell overlay={
          <>
            <SceneTransition frame={frame} sceneStart={SCENE_2_START} />
            <SceneTransition frame={frame} sceneStart={SCENE_3_START} />
          </>
        }>
          <Sequence from={SCENE_1_START} durationInFrames={SCENE_2_START - SCENE_1_START}>
            <Scene1 frame={frame} />
          </Sequence>
          <Sequence from={SCENE_2_START} durationInFrames={SCENE_3_START - SCENE_2_START}>
            <Scene2 frame={frame} />
          </Sequence>
          <Sequence from={SCENE_3_START} durationInFrames={TOTAL_FRAMES - SCENE_3_START}>
            <Scene3 frame={frame} />
          </Sequence>
        </PhoneShell>

        {/* Callouts — Scene 1 */}
        <Callout frame={frame} showAt={25} text="10% credit rate" x={0} y={200} color={BRAND_ORANGE} />
        <Callout frame={frame} showAt={50} text="= 100 Buzz Points per Rs.1000" x={0} y={260} color={BRAND_ORANGE} />

        {/* Callouts — Scene 2 */}
        <Callout frame={frame} showAt={SCENE_2_START + 22} text="Toggle ON to redeem!" x={0} y={310} color={SUCCESS_GREEN} />
        <Callout frame={frame} showAt={SCENE_2_START + 40} text="1 pt = Rs. 1 off" x={0} y={370} color={REDEEM_PURPLE} />

        {/* Callouts — Scene 3 */}
        <Callout frame={frame} showAt={SCENE_3_START + 20} text="Rs. 10 redeemed! ✓" x={0} y={400} color={BRAND_ORANGE} />
        <Callout frame={frame} showAt={SCENE_3_START + 45} text="Min. points enforced" x={0} y={460} color="#555" />
      </div>

      {/* Bottom brand strip */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
        background: BRAND_ORANGE,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
      }}>
        <span style={{
          color: "#fff",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 4,
          fontFamily: "system-ui",
        }}>
          REBUZZ POS · LOYALTY MADE SIMPLE
        </span>
      </div>

      {/* ─── SFX ─────────────────────────────────────────────────────────── */}
      {/* Phone entrance whoosh */}
      <Sequence from={0} layout="none">
        <Audio src={SFX_WHOOSH} />
      </Sequence>

      {/* Scene 1 callout dings */}
      <Sequence from={25} layout="none">
        <Audio src={SFX_DING} />
      </Sequence>
      <Sequence from={50} layout="none">
        <Audio src={SFX_DING} />
      </Sequence>

      {/* Scene 1 → 2 transition whoosh */}
      <Sequence from={SCENE_2_START - 4} layout="none">
        <Audio src={SFX_WHOOSH} />
      </Sequence>

      {/* Scene 2: toggle switch SFX */}
      <Sequence from={SCENE_2_START + 20} layout="none">
        <Audio src={SFX_SWITCH} />
      </Sequence>

      {/* Scene 2 callout dings */}
      <Sequence from={SCENE_2_START + 22} layout="none">
        <Audio src={SFX_DING} />
      </Sequence>
      <Sequence from={SCENE_2_START + 40} layout="none">
        <Audio src={SFX_DING} />
      </Sequence>

      {/* Scene 2 → 3 transition whoosh */}
      <Sequence from={SCENE_3_START - 4} layout="none">
        <Audio src={SFX_WHOOSH} />
      </Sequence>

      {/* Scene 3 callout dings */}
      <Sequence from={SCENE_3_START + 20} layout="none">
        <Audio src={SFX_DING} />
      </Sequence>
      <Sequence from={SCENE_3_START + 45} layout="none">
        <Audio src={SFX_DING} />
      </Sequence>

      {/* Scene 3: payment button click */}
      <Sequence from={SCENE_3_START + 25} layout="none">
        <Audio src={SFX_CLICK} />
      </Sequence>

    </AbsoluteFill>
  );
};

export default RebuzzDemo;

/**
 * ───────────────────────────────────────────────────
 * REGISTER IN Root.jsx:
 *
 * import {RebuzzDemo} from './RebuzzDemo';
 *
 * export const RemotionRoot = () => (
 *   <>
 *     <Composition
 *       id="RebuzzDemo"
 *       component={RebuzzDemo}
 *       durationInFrames={300}
 *       fps={30}
 *       width={1080}
 *       height={1920}
 *     />
 *   </>
 * );
 * ───────────────────────────────────────────────────
 */
