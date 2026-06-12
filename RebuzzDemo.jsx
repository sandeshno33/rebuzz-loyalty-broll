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
const SCENE_1_START  = 0;    // "Update Loyalty Point" screen
const SCENE_2_START  = 90;   // "Payment Method" with redeem toggle
const SCENE_3_START  = 180;  // "Cash Payment" confirm screen
const TOTAL_FRAMES   = 300;  // 10 seconds

// ─── BRAND ────────────────────────────────────────────────────────────────────
const BRAND_ORANGE   = "#ff6600";
const BRAND_DARK     = "#1a1a1a";
const BRAND_LIGHT    = "#ffffff";
const SUCCESS_GREEN  = "#22c55e";
const REDEEM_PURPLE  = "#9333ea";

// ─── VOICEOVER CAPTIONS ───────────────────────────────────────────────────────
const CAPTIONS = [
  { start: 0,   end: 90,  text: "Set a credit percentage — spend Rs. 1000 at 10%, earn 100 Buzz Points instantly." },
  { start: 90,  end: 180, text: "At checkout, enable Redeem Points — 1 point equals Rs. 1 off their bill." },
  { start: 180, end: 300, text: "You set a minimum points requirement — so customers only redeem once they've earned enough." },
];

// ─── IMPORTS ──────────────────────────────────────────────────────────────────
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";
import { useState } from "react";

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

// ─── PHONE SHELL ──────────────────────────────────────────────────────────────
function PhoneShell({ children }) {
  return (
    <div style={{
      width: 340,
      height: 680,
      background: "#fff",
      borderRadius: 40,
      boxShadow: `0 40px 120px rgba(0,0,0,0.45), 0 0 0 2px #e5e5e5, inset 0 0 0 1px rgba(255,255,255,0.8)`,
      overflow: "hidden",
      position: "relative",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Status bar */}
      <div style={{
        height: 28,
        background: "#f8f8f8",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 16px",
        fontSize: 10,
        color: "#555",
        fontFamily: "system-ui, sans-serif",
        flexShrink: 0,
      }}>
        <span style={{ fontWeight: 700 }}>3:09</span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <svg width="14" height="10" viewBox="0 0 14 10"><rect x="0" y="3" width="2" height="7" rx="1" fill="#333"/><rect x="3" y="2" width="2" height="8" rx="1" fill="#333"/><rect x="6" y="1" width="2" height="9" rx="1" fill="#333"/><rect x="9" y="0" width="2" height="10" rx="1" fill="#333"/><path d="M12.5 4.5 C13.3 3.5 13.3 6.5 12.5 5.5" stroke="#333" strokeWidth="1" fill="none"/></svg>
          <svg width="16" height="8" viewBox="0 0 16 8"><rect x="0" y="1" width="13" height="6" rx="1.5" stroke="#333" strokeWidth="1" fill="none"/><rect x="1" y="2" width="9" height="4" rx="0.5" fill={SUCCESS_GREEN}/><rect x="13.5" y="2.5" width="1.5" height="3" rx="0.5" fill="#333"/></svg>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {children}
      </div>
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
          boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 0" }}>
            {[["Discount", "Rs 0.00"], ["Subtotal", "Rs 400.00"], ["Tax", "Rs 0.00"], ["Total", redeemApplied ? "Rs 390.00" : "Rs 400.00"]].map(([k, v], i) => (
              <div key={i} style={{ textAlign: i % 2 === 0 ? "left" : "right" }}>
                <div style={{ fontSize: 10, color: "#888", marginBottom: 2 }}>{k}</div>
                <div style={{ fontWeight: 700, fontSize: i === 3 ? 15 : 13, color: i === 3 && redeemApplied ? BRAND_ORANGE : "#111" }}>{v}</div>
              </div>
            ))}
          </div>
          {redeemApplied && (
            <div style={{
              marginTop: 10,
              background: "#f3e8ff",
              borderRadius: 8,
              padding: "6px 10px",
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11,
              color: REDEEM_PURPLE,
              fontWeight: 600,
            }}>
              <span>🎁 Redeem Points Applied:</span>
              <span>-Rs 10.00</span>
            </div>
          )}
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
          <span style={{ fontSize: 13, color: "#444" }}>sandeshno33@gmail.com</span>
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

// ─── CAPTION BAR ──────────────────────────────────────────────────────────────
function CaptionBar({ frame }) {
  const caption = CAPTIONS.find(c => frame >= c.start && frame < c.end);
  if (!caption) return null;
  const localProgress = interpolate(frame - caption.start, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute",
      bottom: 60,
      left: "50%",
      transform: `translateX(-50%)`,
      width: "88%",
      background: "rgba(0,0,0,0.75)",
      borderRadius: 14,
      padding: "12px 16px",
      textAlign: "center",
      opacity: localProgress,
    }}>
      <p style={{
        color: "#fff",
        fontSize: 22,
        lineHeight: 1.4,
        fontFamily: "'Georgia', serif",
        margin: 0,
        fontStyle: "italic",
      }}>
        {caption.text}
      </p>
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
      left: x,
      opacity: opacity * progress,
      transform: `scale(${progress})`,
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

// ─── SCENE TRANSITION ─────────────────────────────────────────────────────────
function SceneTransition({ frame, sceneStart }) {
  const localFrame = frame - sceneStart;
  if (localFrame < 0 || localFrame > 12) return null;
  const opacity = interpolate(localFrame, [0, 6, 12], [1, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      background: "#fff",
      opacity,
      zIndex: 50,
      pointerEvents: "none",
    }} />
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
      top: 56,
      left: "50%",
      transform: `translateX(-50%) scale(${scale})`,
      zIndex: 10,
      textAlign: "center",
    }}>
      <div style={{
        background: BRAND_ORANGE,
        borderRadius: 20,
        padding: "8px 22px",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        boxShadow: `0 8px 30px rgba(255,102,0,0.5)`,
      }}>
        <span style={{ fontSize: 20 }}>⚡</span>
        <span style={{ color: "#fff", fontWeight: 900, fontSize: 22, letterSpacing: 1.5, fontFamily: "system-ui" }}>REBUZZ</span>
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

      {/* Phone container */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, calc(-50% + ${phoneY}px))`,
        opacity: phoneOpacity,
        zIndex: 5,
      }}>
        <PhoneShell>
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

        {/* Scene transition flashes */}
        <SceneTransition frame={frame} sceneStart={SCENE_2_START} />
        <SceneTransition frame={frame} sceneStart={SCENE_3_START} />

        {/* Callouts — Scene 1 */}
        <Callout frame={frame} showAt={25} text="10% credit rate" x={-160} y={200} color={BRAND_ORANGE} />
        <Callout frame={frame} showAt={50} text="= 100 Buzz Points per Rs.1000" x={-80} y={260} color={BRAND_ORANGE} />

        {/* Callouts — Scene 2 */}
        <Callout frame={frame} showAt={SCENE_2_START + 22} text="Toggle ON to redeem!" x={-50} y={310} color={SUCCESS_GREEN} />
        <Callout frame={frame} showAt={SCENE_2_START + 40} text="1 pt = Rs. 1 off" x={120} y={370} color={REDEEM_PURPLE} />

        {/* Callouts — Scene 3 */}
        <Callout frame={frame} showAt={SCENE_3_START + 20} text="Rs. 10 redeemed! ✓" x={60} y={400} color={BRAND_ORANGE} />
        <Callout frame={frame} showAt={SCENE_3_START + 45} text="Min. points enforced" x={-100} y={460} color="#555" />
      </div>

      {/* Caption bar */}
      <CaptionBar frame={frame} />

      {/* Bottom brand strip */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 50,
        background: BRAND_ORANGE,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
      }}>
        <span style={{
          color: "#fff",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2,
          fontFamily: "system-ui",
        }}>
          REBUZZ POS · LOYALTY MADE SIMPLE
        </span>
      </div>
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
