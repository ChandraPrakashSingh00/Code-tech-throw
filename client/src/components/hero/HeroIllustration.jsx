import { motion } from "framer-motion";
import {
  BrainCircuit,
  CloudCog,
  Globe,
  Layers,
  Palette,
  Send,
  Smartphone,
} from "lucide-react";
import useIntroDone from "../motion/useIntroDone";
import { useMediaQuery } from "../motion/ScrollEffects";

/* ============================================================
   HERO ILLUSTRATION
   Blue blob, a stack of glass cards showing </> standing on a
   glowing pedestal, an orbit ring, a plant, a paper plane and
   six floating service cards.

   Everything is placed in % of the box and sized in `em`; the
   em is tied to the box width (container query units), so the
   whole scene scales as one piece.
============================================================ */

const EASE = [0.22, 1, 0.36, 1];

// scene centre the cards fly out from (in % of the box)
const CENTER = { x: 44, y: 50 };

// `phone` is where each card sits on phones, where the cards are
// drawn larger; the right-hand column is measured from the right edge
const CARDS = [
  { label: ["Web", "Development"], icon: Globe, left: 6, top: 16, rotate: 3, phone: { left: 2, top: 8 } },
  { label: ["Mobile App", "Development"], icon: Smartphone, left: 2, top: 33, rotate: -2, phone: { left: 0, top: 27 } },
  { label: ["AI & ML", "Solutions"], icon: BrainCircuit, left: 0, top: 51, rotate: 1, phone: { left: 1, top: 46 } },
  { label: ["Cloud & DevOps", "Solutions"], icon: CloudCog, left: 63, top: 17, rotate: -4, phone: { right: 0, top: 10 } },
  { label: ["UI/UX", "Design"], icon: Palette, left: 75, top: 34, rotate: -4, phone: { right: 3, top: 29 } },
  { label: ["Digital", "Solutions"], icon: Layers, left: 74, top: 52, rotate: -3, phone: { right: 0, top: 48 } },
];

const PHONE_QUERY = "(max-width: 639px)";

// box is 940 × 740, so 1% of height = 0.787% of width
const H = 740 / 940;
// root font-size is 1.6cqw, so 1% of width = 1 / 1.6 em
const toEm = (percentOfWidth) => percentOfWidth / 1.6;
// on phones the cards use 2.5cqw instead, so they stay readable
const PHONE_CARD_FONT = "clamp(7.5px, 2.5cqw, 11px)";
const toPhoneEm = (percentOfWidth) => percentOfWidth / 2.5;
// rough size of a phone card, in % of the box width
const PHONE_CARD = { width: 30, height: 11 };

/* ---------- pedestal disc: side band + top face ---------- */
function Disc({ cx, top, width, height, side, face, band, glow, delay, play }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: "1.6em" }}
      animate={play ? { opacity: 1, y: "0em" } : undefined}
      transition={{ delay, duration: 0.8, ease: EASE }}
      style={{ position: "absolute", left: `${cx - width / 2}%`, top: `${top}%`, width: `${width}%`, height: `${height + side}%` }}
    >
      {/* side band */}
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: `${(height / (height + side)) * 100}%`,
          borderRadius: "50%",
          background: band,
          boxShadow: glow ? "0 0 2.4em rgba(47,123,255,.55)" : "0 1.6em 2.6em -1.2em rgba(15,60,150,.45)",
        }}
      />
      {/* top face */}
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: `${(height / (height + side)) * 100}%`,
          borderRadius: "50%",
          background: face,
          boxShadow: "inset 0 -0.3em 0.8em rgba(47,123,255,.12)",
        }}
      />
    </motion.div>
  );
}

/* ---------- </> glass card ---------- */
function GlassCard({ left, top, opacity = 1, front = false, delay, play }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: "-3em" }}
      animate={play ? { opacity, y: "0em" } : undefined}
      transition={{ delay, duration: 0.9, ease: EASE }}
      style={{
        position: "absolute",
        left: `${left}%`,
        top: `${top}%`,
        width: "22%",
        aspectRatio: "1 / 1",
        borderRadius: "1.9em",
        border: "1px solid rgba(255,255,255,.9)",
        background: front
          ? "linear-gradient(150deg, rgba(255,255,255,.97), rgba(232,241,255,.9))"
          : "linear-gradient(150deg, rgba(255,255,255,.75), rgba(214,229,255,.55))",
        boxShadow: front
          ? "0 2.4em 4em -1.6em rgba(10,60,160,.55), inset 0 0 0 1px rgba(255,255,255,.6)"
          : "0 1.4em 3em -1.6em rgba(10,60,160,.4)",
        backdropFilter: "blur(6px)",
        display: "grid",
        placeItems: "center",
      }}
    >
      {front && (
        <svg viewBox="0 0 120 90" style={{ width: "58%" }} aria-hidden="true">
          <defs>
            <linearGradient id="hero-code" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1557e6" />
              <stop offset="100%" stopColor="#3b8cff" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#hero-code)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M34 20 L10 45 L34 70" />
            <path d="M86 20 L110 45 L86 70" />
            <path d="M68 12 L52 78" />
          </g>
        </svg>
      )}
    </motion.div>
  );
}

/* ---------- orbit ring (back half behind the cards, front half over them) ---------- */
function OrbitArc({ half, play }) {
  const top = "M 20 100 A 220 62 0 0 1 460 100";
  const bottom = "M 460 100 A 220 62 0 0 1 20 100";

  return (
    <svg
      viewBox="0 0 480 200"
      aria-hidden="true"
      style={{ position: "absolute", left: "20%", top: "46%", width: "48%", height: `${48 * (200 / 480) / H}%`, overflow: "visible", zIndex: half === "back" ? 3 : 5 }}
    >
      <defs>
        <linearGradient id={`hero-ring-${half}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1557e6" stopOpacity="0.15" />
          <stop offset="45%" stopColor="#2f7bff" />
          <stop offset="100%" stopColor="#8fd0ff" stopOpacity={half === "back" ? 0.4 : 1} />
        </linearGradient>
      </defs>
      <g transform="rotate(-10 240 100)">
        <motion.path
          d={half === "back" ? top : bottom}
          fill="none"
          stroke={`url(#hero-ring-${half})`}
          strokeWidth={half === "back" ? 5 : 8}
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 6px rgba(47,123,255,.8))" }}
          initial={{ pathLength: 0 }}
          animate={play ? { pathLength: 1 } : undefined}
          transition={{ delay: 1.1, duration: 1, ease: EASE }}
        />
        {half === "front" && play && (
          <circle r="7" fill="#e8f4ff" style={{ filter: "drop-shadow(0 0 8px #6fb0ff)" }}>
            <animateMotion dur="3.2s" begin="2s" repeatCount="indefinite" path={bottom} />
            <animate attributeName="opacity" values="0;1;1;0" dur="3.2s" begin="2s" repeatCount="indefinite" />
          </circle>
        )}
      </g>
    </svg>
  );
}

/* ---------- plant in a pot ---------- */
const LEAVES = [
  { d: "M60 92 C40 78 26 58 30 30 C48 46 60 66 60 92 Z", rot: -6, fill: "#2fb36a" },
  { d: "M60 92 C78 76 92 56 88 28 C70 44 60 64 60 92 Z", rot: 6, fill: "#3fca78" },
  { d: "M60 92 C52 66 52 40 62 14 C72 40 70 66 60 92 Z", rot: 0, fill: "#4bd486" },
  { d: "M60 94 C38 92 20 84 8 66 C30 64 48 74 60 94 Z", rot: -10, fill: "#28a35f" },
  { d: "M60 94 C82 92 100 84 112 66 C90 64 72 74 60 94 Z", rot: 10, fill: "#33b96d" },
];

function Plant({ play }) {
  return (
    <motion.svg
      viewBox="0 0 120 170"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={play ? { opacity: 1, scale: 1 } : undefined}
      transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
      style={{ position: "absolute", left: "10%", top: "60%", width: "12.5%", zIndex: 6, transformOrigin: "50% 100%", overflow: "visible" }}
    >
      {LEAVES.map((leaf, index) => (
        <path
          key={index}
          d={leaf.d}
          fill={leaf.fill}
          style={{
            "--leaf-rot": `${leaf.rot}deg`,
            transformOrigin: "60px 94px",
            transformBox: "view-box",
            animation: `cx-sway ${3.4 + index * 0.4}s ease-in-out ${index * 0.2}s infinite`,
          }}
        />
      ))}
      <path d="M32 96 H88 L80 160 C79 165 75 168 70 168 H50 C45 168 41 165 40 160 Z" fill="#ffffff" />
      <path d="M32 96 H88 L86 110 H34 Z" fill="#e6efff" />
      <path d="M32 96 H88 L80 160 C79 165 75 168 70 168 H50 C45 168 41 165 40 160 Z" fill="none" stroke="#d6e4ff" strokeWidth="1.5" />
    </motion.svg>
  );
}

/* ---------- floating service card ---------- */
// offset (in em) from a card's spot back to the centre of the scene
function flyFrom(card, phone) {
  if (!phone) {
    return { x: toEm(CENTER.x - card.left - 8), y: toEm((CENTER.y - card.top - 5) * H) };
  }
  const { left = 100 - card.phone.right - PHONE_CARD.width, top } = card.phone;
  return {
    x: toPhoneEm(CENTER.x - left - PHONE_CARD.width / 2),
    y: toPhoneEm((CENTER.y - top) * H - PHONE_CARD.height / 2),
  };
}

function ServiceCard({ card, index, play, phone }) {
  const Icon = card.icon;
  const spot = phone ? card.phone : card;
  // start behind the centre of the scene, then fly out to its spot
  const from = flyFrom(card, phone);

  return (
    <motion.div
      initial={{ opacity: 0, x: `${from.x}em`, y: `${from.y}em`, scale: 0.4 }}
      animate={play ? { opacity: 1, x: "0em", y: "0em", scale: 1 } : undefined}
      transition={{ delay: 1.2 + index * 0.1, type: "spring", stiffness: 90, damping: 15 }}
      style={{
        position: "absolute",
        left: spot.right === undefined ? `${spot.left}%` : "auto",
        right: spot.right === undefined ? "auto" : `${spot.right}%`,
        top: `${spot.top}%`,
        zIndex: 6,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: phone ? ".7em" : ".9em",
          padding: phone ? ".7em 1em .7em .8em" : ".95em 1.4em .95em 1.1em",
          borderRadius: "1.1em",
          background: "#ffffff",
          boxShadow: "0 1.6em 3em -1.4em rgba(15,60,150,.42), 0 0 0 1px rgba(15,60,150,.04)",
          transform: `rotate(${card.rotate}deg)`,
          animation: `cx-bob ${6.5 + index * 0.9}s ease-in-out ${index * 0.35}s infinite`,
          whiteSpace: "nowrap",
        }}
      >
        <Icon size={phone ? "2.2em" : "2.5em"} strokeWidth={1.7} color="#1662f0" style={{ flex: "none" }} />
        <span style={{ fontFamily: "Outfit, Inter, sans-serif", fontSize: "1.25em", fontWeight: 500, lineHeight: 1.25, color: "#14213d" }}>
          {card.label[0]}
          <br />
          {card.label[1]}
        </span>
      </div>
    </motion.div>
  );
}

function Sphere({ left, top, size, delay }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        left: `${left}%`,
        top: `${top}%`,
        width: `${size}%`,
        aspectRatio: "1 / 1",
        borderRadius: "50%",
        background: "radial-gradient(circle at 35% 30%, #d7e8ff, #3d86ff 55%, #1452d4)",
        boxShadow: "0 .8em 1.6em -.6em rgba(20,82,212,.6)",
        animation: `cx-float ${6 + delay}s ease-in-out ${delay}s infinite`,
        zIndex: 4,
      }}
    />
  );
}

function HeroIllustration() {
  const play = useIntroDone();
  const phone = useMediaQuery(PHONE_QUERY);

  return (
    <div className="relative w-full [container-type:inline-size]">
      <div
        className="relative w-full"
        style={{ aspectRatio: "940 / 740", fontSize: "1.6cqw" }}
      >
        {/* glow + blob */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "12%",
            top: "6%",
            width: "70%",
            height: "80%",
            borderRadius: "50%",
            background: "radial-gradient(closest-side, rgba(61,134,255,.18), transparent)",
          }}
        />
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={play ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1, ease: EASE }}
          style={{ position: "absolute", left: "24%", top: "13%", width: "52%", height: "62%", zIndex: 1 }}
        >
          <span
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(140deg, #1a5ff0 0%, #3a85ff 48%, #86b8ff 100%)",
              boxShadow: "inset -2em -3em 5em rgba(255,255,255,.22), 0 3em 6em -2em rgba(26,95,240,.45)",
              animation: "cx-morph 14s ease-in-out infinite",
            }}
          />
        </motion.div>

        {/* paper plane + dashed trail */}
        <svg
          viewBox="0 0 260 110"
          aria-hidden="true"
          style={{ position: "absolute", left: "35%", top: "4%", width: "24%", overflow: "visible", zIndex: 2 }}
        >
          <motion.path
            d="M4 104 C40 70 70 96 96 74 C118 56 96 40 116 34 C140 26 150 52 176 40 C204 28 214 18 236 8"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="6 8"
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 1 } : undefined}
            transition={{ delay: 1.6, duration: 0.6 }}
            style={{ animation: "cx-dash 1.6s linear infinite" }}
          />
        </svg>
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, x: "-8em", y: "5em", rotate: -20 }}
          animate={play ? { opacity: 1, x: "0em", y: "0em", rotate: 0 } : undefined}
          transition={{ delay: 1.5, duration: 1.1, ease: EASE }}
          style={{ position: "absolute", left: "57%", top: "-1%", zIndex: 2 }}
        >
          <span style={{ display: "block", animation: "cx-float 5s ease-in-out infinite" }}>
            <Send size="3.6em" color="#1662f0" fill="#3b82f6" strokeWidth={1.4} style={{ transform: "rotate(-8deg)" }} />
          </span>
        </motion.span>

        {/* pedestal (base → ring → top disc) */}
        <div style={{ position: "absolute", inset: 0, zIndex: 2 }}>
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "12%",
              top: "88%",
              width: "62%",
              height: "8%",
              borderRadius: "50%",
              background: "radial-gradient(closest-side, rgba(15,60,150,.25), transparent)",
              filter: "blur(6px)",
            }}
          />
          <Disc
            cx={43}
            top={74}
            width={64}
            height={16}
            side={5}
            face="radial-gradient(ellipse at 50% 40%, #ffffff, #e8f1ff 70%, #d6e5ff)"
            band="linear-gradient(180deg, #dbe8ff, #b7cfff)"
            delay={0.3}
            play={play}
          />
          <Disc
            cx={43}
            top={69}
            width={44}
            height={10}
            side={3.2}
            face="radial-gradient(ellipse at 50% 40%, #ffffff, #eaf2ff)"
            band="linear-gradient(90deg, #1452d4, #3d8bff 50%, #1452d4)"
            glow
            delay={0.45}
            play={play}
          />
          <Disc
            cx={43}
            top={64.5}
            width={31}
            height={7}
            side={2.4}
            face="radial-gradient(ellipse at 50% 40%, #ffffff, #e6efff)"
            band="linear-gradient(90deg, #1a5ff0, #5aa0ff 50%, #1a5ff0)"
            delay={0.6}
            play={play}
          />

          {/* "IDEAS → CODE → REAL SOLUTIONS" along the base */}
          <motion.svg
            viewBox="0 0 600 120"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 1 } : undefined}
            transition={{ delay: 1.4, duration: 0.8 }}
            style={{ position: "absolute", left: "13%", top: "82%", width: "60%", overflow: "visible" }}
          >
            <defs>
              <path id="hero-base-arc" d="M40 40 Q300 120 560 40" />
            </defs>
            <text
              fill="#55658a"
              style={{ fontFamily: "Outfit, Inter, sans-serif", fontSize: 17, fontWeight: 500, letterSpacing: 6 }}
            >
              <textPath href="#hero-base-arc" startOffset="50%" textAnchor="middle">
                IDEAS  →  CODE  →  REAL SOLUTIONS
              </textPath>
            </text>
          </motion.svg>
        </div>

        {/* glass cards with the orbit passing through */}
        <OrbitArc half="back" play={play} />
        <div style={{ position: "absolute", inset: 0, zIndex: 4 }}>
          <GlassCard left={37.5} top={33} opacity={0.35} delay={0.7} play={play} />
          <GlassCard left={35} top={37} opacity={0.6} delay={0.8} play={play} />
          <GlassCard left={32} top={41} front delay={0.9} play={play} />
        </div>
        <OrbitArc half="front" play={play} />

        <Sphere left={54} top={17} size={4.2} delay={0} />
        <Sphere left={72} top={72} size={3} delay={1.2} />
        <Sphere left={64} top={60} size={1.5} delay={0.6} />

        <Plant play={play} />

        {/* floating service cards */}
        <div className="absolute inset-0 z-[6]" style={phone ? { fontSize: PHONE_CARD_FONT } : undefined}>
          {CARDS.map((card, index) => (
            <ServiceCard key={card.label.join(" ")} card={card} index={index} play={play} phone={phone} />
          ))}
        </div>

        {/* handwritten note */}
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={play ? { clipPath: "inset(0 0% 0 0)" } : undefined}
          transition={{ delay: 2, duration: 1.2, ease: "easeInOut" }}
          style={{
            position: "absolute",
            // pulled in on phones so it doesn't run off the screen
            left: phone ? "74%" : "80%",
            top: phone ? "73%" : "70%",
            zIndex: 6,
            transform: "rotate(-10deg)",
            fontFamily: "Caveat, cursive",
            fontWeight: 700,
            fontSize: "2.5em",
            lineHeight: 1.05,
            color: "#1f5fe0",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ display: "block", paddingLeft: ".3em" }}>Let&apos;s</span>
          <span style={{ display: "block" }}>Build Something</span>
          <span style={{ display: "block", paddingLeft: "1.6em" }}>Great!</span>
          <svg viewBox="0 0 200 30" style={{ display: "block", width: "6em", marginLeft: "1.4em" }}>
            <path d="M4 24 C60 10 120 6 196 4" fill="none" stroke="#1f5fe0" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroIllustration;
