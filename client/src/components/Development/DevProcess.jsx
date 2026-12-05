import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Brush,
  Bug,
  CodeXml,
  FileText,
  Headphones,
  Lightbulb,
  Rocket,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import { revealProps, tiltParent, tiltVariants } from "../motion/Reveal";
import { useMediaQuery } from "../motion/ScrollEffects";
import DotGrid from "../motion/DotGrid";
import PaperPlane from "../motion/PaperPlane";
import Swoosh from "../motion/Swoosh";

/* ============================================================
   OUR DEVELOPMENT PROCESS
   Header with a handwritten "Your Idea / Our Process / Real
   Impact" note and a paper plane, seven numbered step cards
   joined by arrows, then a row of promises around a "Your
   Success, Our Priority" pill.

   One step is highlighted at a time. On wide screens the cards
   sit in one row and the highlight walks through the steps by
   itself (pointing at a card takes over). Below 1280px the
   steps stack into a vertical timeline and the step crossing
   the middle of the screen is highlighted.
============================================================ */

const DISPLAY_FONT = { fontFamily: "Outfit, Inter, sans-serif" };
const HAND_FONT = { fontFamily: "Caveat, cursive" };
const AUTOPLAY_MS = 2800;
const WIDE_QUERY = "(min-width: 1280px)";

const processSteps = [
  {
    icon: Lightbulb,
    title: "Idea & Discovery",
    description: "Understanding your vision, goals and business challenges.",
  },
  {
    icon: FileText,
    title: "Requirement Analysis",
    description: "Defining features, scope, users and project requirements.",
  },
  {
    icon: Brush,
    title: "UI/UX Design",
    description: "Creating intuitive, modern and user-focused experiences.",
  },
  {
    icon: CodeXml,
    title: "Development",
    description: "Building scalable, secure and high-performance solutions.",
  },
  {
    icon: Bug,
    title: "Testing & Integration",
    description: "Ensuring quality, performance and seamless integration.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    description: "Launching your application with an optimized setup.",
  },
  {
    icon: Headphones,
    title: "Maintenance & Support",
    description: "Continuous updates, monitoring and technical assistance.",
  },
];

const promises = [
  { icon: Shield, title: "On-Time Delivery", note: "Meet your goals" },
  { icon: CodeXml, title: "High Quality Code", note: "Clean & maintainable" },
  { icon: Users, title: "Expert Team", note: "Skilled & experienced" },
  { icon: Headphones, title: "24/7 Support", note: "Always here for you" },
];

/* ============================================================
   DECORATION
============================================================ */

// Short line with an arrow tip pointing at whatever sits next to it.
function LeadLine({ toward = "right", className = "" }) {
  const right = toward === "right";

  return (
    <span
      aria-hidden="true"
      className={`
        relative
        block
        h-px
        ${right
          ? "bg-[linear-gradient(90deg,rgba(22,98,240,0.15),#1662f0)]"
          : "bg-[linear-gradient(270deg,rgba(22,98,240,0.15),#1662f0)]"}
        ${className}
      `}
    >
      <span
        className={`
          absolute
          top-1/2
          h-0
          w-0
          -translate-y-1/2
          border-y-[4px]
          border-y-transparent
          ${right ? "right-0 border-l-[6px] border-l-[#1662f0]" : "left-0 border-r-[6px] border-r-[#1662f0]"}
        `}
      />
    </span>
  );
}

// "Your Idea / Our Process / Real Impact", written out line by line.
const inkVariants = {
  hidden: { clipPath: "inset(-20% 100% -20% 0)" },
  show: (line) => ({
    clipPath: "inset(-20% 0% -20% 0)",
    transition: { duration: 0.7, delay: 0.5 + line * 0.5, ease: "easeOut" },
  }),
};

const strokeVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (delay) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.5, delay, ease: "easeOut" },
  }),
};

function HandNote() {
  const line = (text, index, className) => (
    <motion.span custom={index} variants={inkVariants} className={`block w-fit ${className}`}>
      {text}
    </motion.span>
  );

  return (
    <motion.div
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      style={HAND_FONT}
      className="pointer-events-none absolute left-[4%] top-[58px] hidden -rotate-[18deg] text-[31px] font-bold leading-[1.02] text-[#1662f0] xl:block"
    >
      {line("Your Idea", 0, "")}
      {line("Our Process", 1, "pl-4")}
      {line("Real Impact", 2, "pl-9")}

      {/* sparks either side + underline */}
      <svg viewBox="0 0 40 30" fill="none" className="absolute -left-10 top-0 w-9">
        {["M6 20 L16 22", "M10 8 L18 15", "M22 2 L24 11"].map((d, index) => (
          <motion.path
            key={d}
            custom={0.3 + index * 0.08}
            variants={strokeVariants}
            d={d}
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <svg viewBox="0 0 30 30" fill="none" className="absolute -right-7 top-[30px] w-7">
        {["M4 10 L12 4", "M6 18 L16 16"].map((d, index) => (
          <motion.path
            key={d}
            custom={1.1 + index * 0.08}
            variants={strokeVariants}
            d={d}
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <svg viewBox="0 0 160 20" fill="none" className="absolute -bottom-3 left-7 w-[165px]">
        <motion.path
          custom={2.1}
          variants={strokeVariants}
          d="M2 16 C 50 10, 100 6, 158 3"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

/* ============================================================
   STEP PIECES
============================================================ */

function StepIcon({ icon: Icon, active, compact = false }) {
  return (
    <span
      className={`
        relative
        grid
        shrink-0
        place-items-center
        rounded-full
        transition-colors
        duration-500
        ${compact ? "h-[60px] w-[60px]" : "h-[84px] w-[84px]"}
        ${active
          ? "bg-white/15"
          : "bg-[radial-gradient(circle_at_50%_35%,#f5f9ff,#e0eafc)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.9)]"}
      `}
    >
      <span
        className={`
          grid
          place-items-center
          rounded-full
          transition-all
          duration-500
          ${compact ? "h-[42px] w-[42px]" : "h-[56px] w-[56px]"}
          ${active
            ? "bg-white text-[#1662f0] shadow-[0_10px_22px_-8px_rgba(4,30,90,0.55)]"
            : "bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)] text-white shadow-[0_10px_20px_-8px_rgba(22,98,240,0.75)]"}
        `}
      >
        <Icon size={compact ? 19 : 24} strokeWidth={2} />
      </span>
    </span>
  );
}

function NumberBadge({ index, active }) {
  return (
    <span
      className={`
        rounded-full
        px-2.5
        py-[3px]
        text-[12px]
        font-bold
        transition-colors
        duration-500
        ${active ? "bg-white/20 text-white" : "bg-[#eaf1fe] text-[#1662f0]"}
      `}
    >
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

// Blue fill that fades in over the white card when it is highlighted.
function ActiveFill({ active }) {
  return (
    <span
      aria-hidden="true"
      className={`
        pointer-events-none
        absolute
        -inset-px
        rounded-[inherit]
        bg-[linear-gradient(165deg,#3483ff_0%,#1662f0_55%,#0b55e3_100%)]
        transition-opacity
        duration-500
        ${active ? "opacity-100" : "opacity-0"}
      `}
    />
  );
}

const cardBase = `
  relative
  rounded-[20px]
  border
  border-[#e9f0fb]
  border-b-[3px]
  bg-white
  transition-[transform,box-shadow,border-color]
  duration-500
`;

const cardState = (active) =>
  active
    ? "border-b-[#0b55e3] shadow-[0_30px_50px_-24px_rgba(22,98,240,0.65)]"
    : "border-b-[#1662f0] shadow-[0_22px_44px_-30px_rgba(13,27,62,0.35)]";

const connectorClass = `
  absolute
  z-20
  grid
  h-7
  w-7
  place-items-center
  rounded-full
  bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)]
  text-white
  shadow-[0_8px_16px_-6px_rgba(22,98,240,0.8)]
  ring-[3px]
  ring-white
`;

const connectorVariants = {
  hidden: { scale: 0, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { delay: 0.45, type: "spring", stiffness: 260, damping: 16 },
  },
};

/* ---------- wide: one column per step ---------- */
// Each step's entrance (tilt + blur) gives it its own layer, so later
// steps would paint over the arrow that pokes out of the step before
// them; `layer` keeps earlier steps on top.
function StepColumn({ step, index, active, last, layer, onActivate }) {
  return (
    <motion.li variants={tiltVariants} className="relative" style={{ zIndex: layer }}>
      <article
        onMouseEnter={onActivate}
        className={`${cardBase} ${cardState(active)} flex h-full flex-col items-center px-4 pb-5 pt-4 text-center ${active ? "-translate-y-2" : ""}`}
      >
        {/* speech-bubble tail under the highlighted card */}
        <span
          aria-hidden="true"
          className={`absolute -bottom-[10px] left-1/2 h-[18px] w-[18px] -translate-x-1/2 rotate-45 rounded-[3px] bg-[#0b55e3] transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}
        />
        <ActiveFill active={active} />

        <div className="relative flex h-full w-full flex-col items-center">
          <div className="self-start">
            <NumberBadge index={index} active={active} />
          </div>

          <div className="mt-1">
            <StepIcon icon={step.icon} active={active} />
          </div>

          <h3
            className={`
              mt-4
              flex
              min-h-[2.7em]
              items-center
              text-[17px]
              font-bold
              leading-snug
              transition-colors
              duration-500
              ${active ? "text-white" : "text-[#0d1b3e]"}
            `}
          >
            {step.title}
          </h3>

          <p
            className={`
              mt-2
              text-[13.5px]
              leading-[1.65]
              transition-colors
              duration-500
              ${active ? "text-white/85" : "text-[#5b6b8c]"}
            `}
          >
            {step.description}
          </p>

          <span className="mt-auto block pt-5">
            <span
              className={`block h-[2px] w-9 rounded-full transition-colors duration-500 ${active ? "bg-white/80" : "bg-[#1662f0]"}`}
            />
          </span>
        </div>
      </article>

      {!last && (
        <motion.span
          variants={connectorVariants}
          aria-hidden="true"
          className={`${connectorClass} -right-[24px] top-[100px]`}
        >
          <ArrowRight size={14} strokeWidth={2.6} />
        </motion.span>
      )}
    </motion.li>
  );
}

/* ---------- narrow: a vertical timeline ---------- */
function StepRow({ step, index, active, last, layer }) {
  return (
    <motion.li variants={tiltVariants} data-step={index} className="relative" style={{ zIndex: layer }}>
      <article className={`${cardBase} ${cardState(active)} flex items-center gap-4 p-4 pr-5`}>
        <ActiveFill active={active} />

        <div className="relative">
          <StepIcon icon={step.icon} active={active} compact />
        </div>

        <div className="relative min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            <NumberBadge index={index} active={active} />
            <h3
              className={`text-[16px] font-bold leading-snug transition-colors duration-500 ${active ? "text-white" : "text-[#0d1b3e]"}`}
            >
              {step.title}
            </h3>
          </div>
          <p
            className={`mt-1.5 text-[13.5px] leading-[1.6] transition-colors duration-500 ${active ? "text-white/85" : "text-[#5b6b8c]"}`}
          >
            {step.description}
          </p>
        </div>
      </article>

      {!last && (
        <motion.span
          variants={connectorVariants}
          aria-hidden="true"
          className={`${connectorClass} -bottom-[24px] left-[32px]`}
        >
          <ArrowDown size={14} strokeWidth={2.6} />
        </motion.span>
      )}
    </motion.li>
  );
}

/* ============================================================
   PROMISES ROW
============================================================ */

function PromiseItem({ item }) {
  const Icon = item.icon;

  return (
    <div className="flex items-center gap-3">
      <span className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#f5f9ff,#e0eafc)] text-[#1662f0] shadow-[inset_0_2px_6px_rgba(255,255,255,0.9)]">
        <Icon size={22} strokeWidth={2} />
      </span>
      <span className="text-left">
        <span className="block text-[14.5px] font-semibold text-[#0d1b3e]">{item.title}</span>
        <span className="block text-[12.5px] text-[#7a88a6]">{item.note}</span>
      </span>
    </div>
  );
}

function SuccessPill() {
  return (
    <div
      className="
        relative
        inline-flex
        shrink-0
        items-center
        gap-4
        overflow-hidden
        rounded-full
        bg-[linear-gradient(135deg,#3483ff,#0b55e3)]
        py-3.5
        pl-7
        pr-10
        text-white
        shadow-[0_22px_40px_-16px_rgba(22,98,240,0.75)]
      "
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/20 blur-[2px]"
        style={{ animation: "cx-shine 4.5s ease-in-out infinite" }}
      />
      <Rocket size={26} strokeWidth={1.9} aria-hidden="true" style={{ animation: "cx-bob 4s ease-in-out infinite" }} />
      <span className="relative">
        <span className="block text-[15px] font-semibold leading-tight">Your Success</span>
        <span className="block text-[14px] leading-tight text-white/85">Our Priority</span>
      </span>
    </div>
  );
}

const Divider = () => <span aria-hidden="true" className="h-8 w-px bg-[#d3e0f4]" />;

/* ============================================================
   DEVELOPMENT PROCESS SECTION
============================================================ */

const DevelopmentProcess = () => {
  const count = processSteps.length;
  const wide = useMediaQuery(WIDE_QUERY);
  const reduceMotion = useReducedMotion();

  const listRef = useRef(null);
  const inView = useInView(listRef, { amount: 0.4 });

  // "Development" starts highlighted on wide screens, as in the
  // design; the timeline starts at the first step
  const [active, setActive] = useState(() => (window.matchMedia(WIDE_QUERY).matches ? 3 : 0));
  const [hovering, setHovering] = useState(false);

  // wide: the highlight walks through the steps on its own
  useEffect(() => {
    if (!wide || !inView || hovering || reduceMotion) return undefined;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % count), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, wide, inView, hovering, reduceMotion, count]);

  // narrow: the step crossing the middle of the screen is highlighted
  useEffect(() => {
    const list = listRef.current;
    if (wide || !list) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.step));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    list.querySelectorAll("[data-step]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [wide]);

  return (
    <section
      id="process"
      style={DISPLAY_FONT}
      className="
        relative
        overflow-hidden
        bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)]
        pb-24
        pt-16
        sm:pb-28
        sm:pt-20
        lg:pb-32
        lg:pt-20
      "
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-12 -top-20 h-[260px] w-[260px] rounded-full bg-[#e6effd]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-24 h-[210px] w-[210px] rounded-full bg-[linear-gradient(150deg,#1557e0,#4b93ff)]"
        style={{ animation: "cx-morph 16s ease-in-out infinite" }}
      />
      <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[240px] w-[240px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />

      <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-[240px] w-[240px] rounded-full bg-[#e6effd]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-14 h-[150px] w-[150px] rounded-full bg-[linear-gradient(150deg,#5b9dff,#1557e0)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-16 h-[140px] w-[170px] rounded-full bg-[#dfe9fc] sm:h-[200px] sm:w-[240px]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-10 h-[100px] w-[110px] bg-[linear-gradient(150deg,#4b93ff,#1557e0)] sm:h-[150px] sm:w-[160px]"
        style={{ animation: "cx-morph 18s ease-in-out infinite reverse" }}
      />

      <DotGrid cols={5} rows={4} gap={20} className="left-5 top-[300px]" />
      <DotGrid cols={4} rows={3} gap={20} className="bottom-[110px] left-5" />
      <DotGrid cols={4} rows={5} gap={20} className="right-5 top-[190px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <HandNote />
        <PaperPlane planeScale={1.9} className="right-[6%] top-[6px] hidden w-[230px] lg:block xl:w-[250px]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[11%] top-[178px] hidden h-9 w-9 rounded-full bg-[radial-gradient(circle_at_35%_30%,#eef4ff,#c4d9fb)] lg:block"
          style={{ animation: "cx-float 7s ease-in-out infinite" }}
        />

        {/* =====================================================
            HEADER
        ===================================================== */}
        <motion.div {...revealProps()} className="text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <LeadLine toward="right" className="w-8 sm:w-20" />
            <span
              className="
                inline-flex
                items-center
                gap-2.5
                rounded-full
                border-[1.5px]
                border-[#1662f0]
                bg-white
                px-4
                py-2
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.14em]
                text-[#1662f0]
                shadow-[0_8px_24px_-14px_rgba(22,98,240,0.5)]
                sm:px-6
                sm:text-[13px]
              "
            >
              <Settings size={16} strokeWidth={2.2} aria-hidden="true" style={{ animation: "cx-spin 8s linear infinite" }} />
              Our Development Process
            </span>
            <LeadLine toward="left" className="w-8 sm:w-20" />
          </div>

          <h2
            className="
              mx-auto
              mt-6
              w-fit
              text-[36px]
              font-bold
              leading-[1.06]
              tracking-[-0.03em]
              text-[#0d1b3e]
              sm:text-[50px]
              lg:text-[60px]
            "
          >
            Our Development
            <span className="relative mx-auto block w-fit">
              <span className="bg-[linear-gradient(90deg,#1157ea,#2f7cff)] bg-clip-text text-transparent">
                Process
              </span>
              <Swoosh className="-bottom-2 -left-[8%] h-[12px] w-[116%] sm:-bottom-3 sm:h-[16px]" />
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[640px] text-[15px] leading-relaxed text-[#5b6b8c] sm:text-[17px]">
            From concept to launch, our structured process transforms ideas into
            scalable, reliable and impactful digital solutions.
          </p>
        </motion.div>

        {/* =====================================================
            STEPS
        ===================================================== */}
        <motion.ol
          ref={listRef}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={tiltParent(0.08, 0.05)}
          style={{ perspective: 1400 }}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={(event) => event.pointerType === "mouse" && setHovering(false)}
          className={
            wide
              ? "mt-14 grid grid-cols-7 gap-5 pb-3"
              : "mx-auto mt-10 flex max-w-[680px] flex-col gap-5 sm:mt-12"
          }
        >
          {processSteps.map((step, index) =>
            wide ? (
              <StepColumn
                key={step.title}
                step={step}
                index={index}
                active={index === active}
                last={index === count - 1}
                layer={count - index}
                onActivate={() => setActive(index)}
              />
            ) : (
              <StepRow
                key={step.title}
                step={step}
                index={index}
                active={index === active}
                last={index === count - 1}
                layer={count - index}
              />
            )
          )}
        </motion.ol>

        {/* =====================================================
            PROMISES
        ===================================================== */}
        <motion.div {...revealProps(0.1)} className="mt-14 lg:mt-16">
          {wide ? (
            <div className="flex items-center justify-center gap-5 2xl:gap-7">
              <PromiseItem item={promises[0]} />
              <Divider />
              <PromiseItem item={promises[1]} />
              <LeadLine toward="right" className="ml-2 w-16 2xl:w-20" />
              <SuccessPill />
              <LeadLine toward="left" className="mr-2 w-16 2xl:w-20" />
              <PromiseItem item={promises[2]} />
              <Divider />
              <PromiseItem item={promises[3]} />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-9">
              <SuccessPill />
              <div className="grid w-full max-w-[680px] grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
                {promises.map((item) => (
                  <PromiseItem key={item.title} item={item} />
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default DevelopmentProcess;
