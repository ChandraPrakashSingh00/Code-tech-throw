import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  ShieldCheck,
  MessageSquareText,
  Expand,
  Handshake,
  Zap,
} from "lucide-react";
import { EASE, revealProps } from "../motion/Reveal";

/* ============================================================
   WHY CHOOSE US — orbit layout
   A round centre piece with a dotted orbit, three reason cards
   on each side (the middle one sits further out) and curved
   arrows pointing from the centre to every card.

   Want a team photo in the circle instead of the logo? Put it
   in /public and set CENTER_IMAGE, e.g. "/why-choose.png".
============================================================ */

const CENTER_IMAGE = null;

const reasons = [
  {
    icon: BriefcaseBusiness,
    title: "Business-Focused Solutions",
    description:
      "We build technology solutions around your business goals, challenges, and growth opportunities.",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    description:
      "We leverage modern web, cloud, AI, and software technologies to build powerful digital experiences.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Reliability",
    description:
      "From clean code to performance and security, we focus on delivering reliable and production-ready solutions.",
  },
  {
    icon: MessageSquareText,
    title: "Transparent Process",
    description:
      "Clear communication, regular updates, and a transparent workflow keep you informed at every stage.",
  },
  {
    icon: Expand,
    title: "Built to Scale",
    description:
      "Our solutions are designed with scalability in mind, so your technology can grow alongside your business.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We don't just deliver projects. We aim to become your trusted technology partner for long-term digital growth.",
  },
];

// icon tile colour per card
const TONES = [
  "bg-[linear-gradient(135deg,#086FFD,#3aa0ff)] text-white shadow-[0_10px_22px_-10px_rgba(8,111,253,0.8)]",
  "bg-emerald-50 text-emerald-600",
  "bg-sky-50 text-sky-600",
  "bg-[#086FFD]/[0.08] text-[#086FFD]",
  "bg-indigo-50 text-indigo-600",
  "bg-amber-50 text-amber-600",
];

// curved arrows from the orbit out towards each card (viewBox units)
const ARROWS = [
  "M -186 -64 Q -210 -66 -232 -104",
  "M -192 0 L -238 0",
  "M -186 64 Q -210 66 -232 104",
  "M 186 -64 Q 210 -66 232 -104",
  "M 192 0 L 238 0",
  "M 186 64 Q 210 66 232 104",
];

const GRADIENT_TEXT = "bg-[linear-gradient(90deg,#086FFD,#3aa0ff)] bg-clip-text text-transparent";

/* ============================================================
   REASON CARD
============================================================ */

function ReasonCard({ item, index, side, orbit = true }) {
  const Icon = item.icon;

  // the middle card on each side sits further out
  const shift = orbit && index % 3 === 1 ? (side === "left" ? -32 : 32) : 0;
  // cards fly out from behind the centre circle
  const fromCentre = orbit ? (side === "left" ? 160 : -160) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: shift + fromCentre, y: orbit ? 0 : 30, scale: 0.8 }}
      whileInView={{ opacity: 1, x: shift, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, delay: (index % 3) * 0.12 + 0.2, ease: EASE }}
      className={orbit ? "w-full max-w-[340px]" : "w-full"}
    >
      <div
        className="
          group
          flex
          h-full
          gap-4
          rounded-[20px]
          border
          border-[#191b1f]/[0.06]
          bg-white
          p-5
          shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-[#086FFD]/20
          hover:shadow-[0_26px_50px_-24px_rgba(8,111,253,0.35)]
          sm:p-6
        "
      >
        <span
          className={`
            grid
            h-12
            w-12
            shrink-0
            place-items-center
            rounded-[14px]
            transition-transform
            duration-300
            group-hover:scale-110
            ${TONES[index % TONES.length]}
          `}
        >
          <Icon size={21} strokeWidth={1.9} />
        </span>

        <span className="min-w-0">
          <h3 className="text-[16.5px] font-bold tracking-[-0.01em] text-[#191b1f]">
            {item.title}
          </h3>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-[#191b1f]/60">
            {item.description}
          </p>
        </span>
      </div>
    </motion.div>
  );
}

/* ============================================================
   CENTRE PIECE
============================================================ */

function CenterPiece({ size }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative grid shrink-0 place-items-center"
      style={{ width: size, height: size }}
    >
      {/* soft glow */}
      <span
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(8,111,253,0.18),transparent_70%)]"
        style={{ animation: "cx-pulse 5s ease-in-out infinite" }}
      />

      {/* dotted orbit */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border-[1.5px] border-dotted border-[#086FFD]/30"
        style={{ animation: "cx-spin 60s linear infinite" }}
      >
        <span className="absolute right-[13%] top-[9%] h-3 w-3 rounded-full bg-[#086FFD]/60 shadow-[0_0_12px_rgba(8,111,253,0.6)]" />
      </span>

      {/* white circle */}
      <span className="relative grid h-[84%] w-[84%] place-items-center overflow-hidden rounded-full bg-white p-[3.5%] shadow-[0_40px_80px_-30px_rgba(8,111,253,0.5),0_0_0_1px_rgba(8,111,253,0.06)]">
        {CENTER_IMAGE ? (
          <img
            src={CENTER_IMAGE}
            alt="CodeCPS Technologies team"
            loading="lazy"
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <span className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_35%,#f4f8ff,#e3eeff)]">
            <span
              aria-hidden="true"
              className="absolute inset-[12%] rounded-full border border-dashed border-[#086FFD]/20"
              style={{ animation: "cx-spin-rev 40s linear infinite" }}
            />
            <span className="relative h-[46%] w-[46%] overflow-hidden rounded-full shadow-[0_22px_44px_-14px_rgba(8,111,253,0.7)]">
              <img src="/logoo.jpeg" alt="CodeCPS Technologies" className="h-full w-full object-cover" />
            </span>
            <span className="relative mt-4 text-[13px] font-bold tracking-[0.02em] text-[#191b1f]">
              We Build. <span className="text-[#086FFD]">You Grow.</span>
            </span>
          </span>
        )}
      </span>
    </motion.div>
  );
}

function OrbitArrows() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-250 -150 500 300"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[500px] -translate-x-1/2 -translate-y-1/2 overflow-visible"
    >
      <defs>
        <marker
          id="why-arrow-head"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9" fill="none" stroke="#3a8dff" strokeWidth="1.6" strokeLinecap="round" />
        </marker>
      </defs>
      {ARROWS.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#3a8dff"
          strokeOpacity="0.75"
          strokeWidth="1.6"
          strokeLinecap="round"
          markerEnd="url(#why-arrow-head)"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 + (index % 3) * 0.12, ease: EASE }}
        />
      ))}
    </svg>
  );
}

/* ============================================================
   SECTION
============================================================ */

const WhyChooseUs = () => {
  const left = reasons.slice(0, 3);
  const right = reasons.slice(3);

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* soft background haze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_45%,#ffffff_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(8,111,253,0.10),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(58,160,255,0.10),transparent)]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        {/* =======================================================
            SECTION HEADER
        ======================================================== */}

        <motion.div {...revealProps()} className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#086FFD]/20 bg-white px-5 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#086FFD] shadow-[0_6px_18px_-12px_rgba(8,111,253,0.6)]">
            Why Choose CodeCPS
          </span>

          <h2 className="mt-5 text-[34px] font-black leading-[1.08] tracking-[-0.03em] text-[#191b1f] sm:text-[44px] lg:text-[54px]">
            Why <span className={GRADIENT_TEXT}>Choose Us</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-[#191b1f]/60">
            We combine technology, creativity, and business understanding to
            build digital solutions that create real and measurable impact.
          </p>
        </motion.div>

        {/* =======================================================
            ORBIT (wide screens)
        ======================================================== */}

        <div className="mt-14 hidden items-center gap-x-14 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          <div className="flex flex-col items-end gap-8">
            {left.map((item, index) => (
              <ReasonCard key={item.title} item={item} index={index} side="left" />
            ))}
          </div>

          <div className="relative">
            <OrbitArrows />
            <CenterPiece size={360} />
          </div>

          <div className="flex flex-col items-start gap-8">
            {right.map((item, index) => (
              <ReasonCard key={item.title} item={item} index={index + 3} side="right" />
            ))}
          </div>
        </div>

        {/* =======================================================
            STACKED (phones, tablets, small laptops)
        ======================================================== */}

        <div className="mt-12 xl:hidden">
          <div className="flex justify-center">
            <CenterPiece size={270} />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {reasons.map((item, index) => (
              <ReasonCard key={item.title} item={item} index={index} side="left" orbit={false} />
            ))}
          </div>
        </div>

        {/* =======================================================
            BOTTOM LINE + CTA
        ======================================================== */}

        <motion.div {...revealProps(0.1)} className="mt-14 text-center xl:mt-16">
          <h3 className="text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-[#191b1f] sm:text-[30px]">
            Your vision. Our technology.{" "}
            <span className={GRADIENT_TEXT}>Built for growth.</span>
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-[14.5px] leading-6 text-[#191b1f]/55">
            Let's transform your ideas into secure, scalable, and
            high-performing digital solutions.
          </p>

          <Link
            to="/contact"
            className="
              cx-shine
              group
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[linear-gradient(120deg,#086FFD,#3aa0ff)]
              px-7
              py-3.5
              text-[14.5px]
              font-bold
              text-white
              shadow-[0_16px_34px_-14px_rgba(8,111,253,0.8)]
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:shadow-[0_22px_40px_-14px_rgba(8,111,253,0.85)]
            "
          >
            <Zap size={16} fill="currentColor" strokeWidth={0} />
            Let's Work Together
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
