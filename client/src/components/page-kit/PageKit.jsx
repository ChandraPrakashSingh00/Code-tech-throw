import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronRight, Plus } from "lucide-react";
import { EASE, revealProps, tiltParent, tiltVariants } from "../motion/Reveal";
import DotGrid from "../motion/DotGrid";
import PaperPlane from "../motion/PaperPlane";
import Swoosh from "../motion/Swoosh";

/* ============================================================
   PAGE KIT
   Building blocks for the inner pages (About, Services) so they
   look like the home page sections: pill labels between lines,
   navy headings with a blue gradient word over a brush stroke,
   blue bands with waves and sparkles, white cards with soft
   shadows, blobs and dot grids in the corners.
============================================================ */

export const DISPLAY_FONT = { fontFamily: "Outfit, Inter, sans-serif" };
export const HAND_FONT = { fontFamily: "Caveat, cursive" };
export const GRADIENT_TEXT = "bg-[linear-gradient(90deg,#1157ea,#2f7cff)] bg-clip-text text-transparent";
export const CONTAINER = "relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10";

// icon tile colour per card (same set as "Why Choose Us" on the home page)
export const TONES = [
  "bg-[linear-gradient(135deg,#086FFD,#3aa0ff)] text-white shadow-[0_10px_22px_-10px_rgba(8,111,253,0.8)]",
  "bg-emerald-50 text-emerald-600",
  "bg-sky-50 text-sky-600",
  "bg-indigo-50 text-indigo-600",
];

export const CARD =
  "rounded-[22px] border border-[#0d1b3e]/[0.06] bg-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_50px_-24px_rgba(8,111,253,0.35)]";

// Rises in from below once, when a quarter of it is on screen.
export const cardEntrance = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.9, ease: EASE },
};

// Parent props for a grid whose children use `tiltVariants`.
export const tiltGroup = (stagger = 0.1, delay = 0.05) => ({
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
  variants: tiltParent(stagger, delay),
  style: { perspective: 1400 },
});

export { tiltVariants };

/* ============================================================
   HEADINGS
============================================================ */

// Pill label between two thin lines; left-aligned labels keep only the trailing line.
export function SectionLabel({ children, icon: Icon, align = "center", light = false, spin = false }) {
  const line = light ? "bg-white/60" : "bg-[#1662f0]/45";

  return (
    <div className={`flex items-center gap-2.5 sm:gap-4 ${align === "center" ? "justify-center" : ""}`}>
      {align === "center" && <span aria-hidden="true" className={`h-px w-5 sm:w-16 ${line}`} />}
      <span
        className={`
          inline-flex
          items-center
          gap-2
          whitespace-nowrap
          rounded-full
          border-[1.5px]
          px-3.5
          py-1.5
          text-[10.5px]
          font-semibold
          uppercase
          tracking-[0.12em]
          sm:px-5
          sm:text-[12px]
          sm:tracking-[0.2em]
          ${light
            ? "border-white/60 bg-white/10 text-white"
            : "border-[#1662f0] bg-white text-[#1662f0] shadow-[0_8px_24px_-14px_rgba(22,98,240,0.5)]"}
        `}
      >
        {Icon && (
          <Icon
            size={14}
            strokeWidth={2.2}
            aria-hidden="true"
            style={spin ? { animation: "cx-spin 8s linear infinite" } : undefined}
          />
        )}
        {children}
      </span>
      <span aria-hidden="true" className={`h-px w-5 sm:w-16 ${line}`} />
    </div>
  );
}

// Blue gradient words over a brush stroke. The stroke wipes in with the
// parent's reveal, so use it inside an element spread with revealProps.
export function Accent({ children, large = false }) {
  return (
    <span className="relative inline-block">
      <span className={GRADIENT_TEXT}>{children}</span>
      <Swoosh
        className={
          large
            ? "-bottom-2 -left-[6%] h-[12px] w-[112%] sm:-bottom-3 sm:h-[16px]"
            : "-bottom-2 -left-[4%] h-[10px] w-[108%] sm:h-[13px]"
        }
      />
    </span>
  );
}

export function SectionHeading({ lead, accent, align = "center", breakAccent = false }) {
  return (
    <h2
      className={`
        mt-5
        text-[32px]
        font-bold
        leading-[1.1]
        tracking-[-0.03em]
        text-[#0d1b3e]
        sm:text-[42px]
        lg:text-[48px]
        ${align === "center" ? "text-center" : ""}
      `}
    >
      {lead}
      {breakAccent ? <br /> : " "}
      <Accent>{accent}</Accent>
    </h2>
  );
}

export function SectionIntro({ children, align = "center" }) {
  return (
    <p
      className={`
        mt-6
        max-w-[640px]
        text-[15px]
        leading-[1.75]
        text-[#5b6b8c]
        sm:text-[16.5px]
        ${align === "center" ? "mx-auto text-center" : ""}
      `}
    >
      {children}
    </p>
  );
}

// Centred label + heading + intro that rise in together.
export function SectionHeader({ label, icon, spin, lead, accent, breakAccent, children, className = "" }) {
  return (
    <motion.div {...revealProps()} className={className}>
      <SectionLabel icon={icon} spin={spin}>{label}</SectionLabel>
      <SectionHeading lead={lead} accent={accent} breakAccent={breakAccent} />
      {children && <SectionIntro>{children}</SectionIntro>}
    </motion.div>
  );
}

/* ============================================================
   BLUE BAND
============================================================ */

const SPARKS = [
  ["8%", "78%", 0],
  ["22%", "18%", 1.2],
  ["57%", "86%", 0.6],
  ["86%", "14%", 1.8],
  ["94%", "70%", 0.9],
];

// Blue gradient panel with soft waves, a sweep of light and sparkles.
export function BlueBand({ className = "", children }) {
  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-[26px]
        border
        border-white/30
        bg-[linear-gradient(100deg,#0a56ee_0%,#1a6dff_45%,#3a92ff_100%)]
        text-white
        shadow-[0_34px_70px_-34px_rgba(10,86,238,0.75),inset_0_1px_0_rgba(255,255,255,0.35)]
        ${className}
      `}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1300 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path d="M0 150 C220 90 380 230 640 170 C860 120 1000 40 1300 90 V260 H0 Z" fill="#ffffff" opacity="0.07" />
        <path d="M0 210 C260 160 420 260 700 220 C940 186 1100 140 1300 170 V260 H0 Z" fill="#ffffff" opacity="0.06" />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,255,255,0.28),transparent)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[18%] bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.18),transparent)]"
        style={{ animation: "cx-shine 6s ease-in-out infinite" }}
      />
      {SPARKS.map(([left, top, delay]) => (
        <span
          key={left}
          aria-hidden="true"
          className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_white]"
          style={{ left, top, animation: `cx-glow 2.6s ease-in-out ${delay}s infinite` }}
        />
      ))}

      <div className="relative">{children}</div>
    </div>
  );
}

/* ============================================================
   ICONS
============================================================ */

// White-ringed icon with a dot travelling round it (for blue bands).
export function RingIcon({ icon: Icon }) {
  return (
    <span className="relative grid h-[64px] w-[64px] shrink-0 place-items-center">
      <span className="absolute inset-0 rounded-full border-2 border-white/25 shadow-[0_0_24px_rgba(255,255,255,0.25)]" />
      <span
        aria-hidden="true"
        className="absolute inset-[-3px] rounded-full border-2 border-transparent border-t-white/70"
        style={{ animation: "cx-spin 6s linear infinite" }}
      />
      <span className="grid h-[46px] w-[46px] place-items-center rounded-full bg-[linear-gradient(145deg,#2f7bff,#0b4fd6)] text-white shadow-[inset_0_2px_6px_rgba(255,255,255,0.35),0_8px_18px_-6px_rgba(4,40,120,0.6)]">
        <Icon size={21} strokeWidth={1.9} />
      </span>
    </span>
  );
}

// Blue icon disc inside a pale ring. `invertOnHover` flips it to
// white for cards that turn blue on hover.
export function StepIcon({ icon: Icon, compact = false, invertOnHover = false }) {
  return (
    <span
      className={`
        relative
        grid
        shrink-0
        place-items-center
        rounded-full
        bg-[radial-gradient(circle_at_50%_35%,#f5f9ff,#e0eafc)]
        shadow-[inset_0_2px_6px_rgba(255,255,255,0.9)]
        transition-colors
        duration-500
        ${compact ? "h-[58px] w-[58px]" : "h-[76px] w-[76px]"}
        ${invertOnHover ? "group-hover:bg-none group-hover:bg-white/15 group-hover:shadow-none" : ""}
      `}
    >
      <span
        className={`
          grid
          place-items-center
          rounded-full
          bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)]
          text-white
          shadow-[0_10px_20px_-8px_rgba(22,98,240,0.75)]
          transition-all
          duration-500
          ${compact ? "h-[40px] w-[40px]" : "h-[52px] w-[52px]"}
          ${invertOnHover ? "group-hover:bg-none group-hover:bg-white group-hover:text-[#1662f0]" : ""}
        `}
      >
        <Icon size={compact ? 18 : 22} strokeWidth={2} />
      </span>
    </span>
  );
}

/* ============================================================
   BUTTONS
   `to` makes a router link; `href` a plain anchor (for #ids,
   mailto: and tel:). Web addresses open in a new tab.
============================================================ */

function ButtonLink({ to, href, className, children }) {
  if (href) {
    const external = /^https?:\/\//.test(href);

    return (
      <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

export function PrimaryButton({ to, href, children, light = false }) {
  return (
    <ButtonLink
      to={to}
      href={href}
      className={`
        cx-shine
        group
        inline-flex
        h-[50px]
        items-center
        justify-center
        gap-3
        rounded-full
        px-7
        text-[15.5px]
        font-medium
        transition-all
        duration-300
        hover:-translate-y-0.5
        ${light
          ? "bg-white text-[#0b63f6] shadow-[0_16px_34px_-16px_rgba(4,30,90,0.6)] hover:bg-[#f2f7ff]"
          : "bg-[#0b63f6] text-white shadow-[0_16px_34px_-14px_rgba(11,99,246,0.85)] hover:bg-[#0954d4]"}
      `}
    >
      {children}
      <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
    </ButtonLink>
  );
}

export function SecondaryButton({ to, href, children, light = false }) {
  return (
    <ButtonLink
      to={to}
      href={href}
      className={`
        group
        inline-flex
        h-[50px]
        items-center
        justify-center
        gap-3
        rounded-full
        border-[1.5px]
        px-7
        text-[15.5px]
        font-medium
        transition-all
        duration-300
        hover:-translate-y-0.5
        ${light
          ? "border-white/70 bg-white/10 text-white hover:bg-white/20"
          : "border-[#0b63f6] bg-white text-[#0b63f6] hover:bg-[#0b63f6]/[0.05]"}
      `}
    >
      {children}
      <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
    </ButtonLink>
  );
}

/* ============================================================
   HANDWRITTEN NOTE
   Lines are written out one after another, then underlined.
============================================================ */

const inkVariants = {
  hidden: { clipPath: "inset(-20% 100% -20% 0)" },
  show: (line) => ({
    clipPath: "inset(-20% 0% -20% 0)",
    transition: { duration: 0.7, delay: 0.5 + line * 0.5, ease: "easeOut" },
  }),
};

const underlineVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (line) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.5, delay: 0.5 + line * 0.5, ease: "easeOut" },
  }),
};

export function HandNote({ lines, className = "" }) {
  return (
    <motion.div
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      style={HAND_FONT}
      className={`pointer-events-none absolute -rotate-[14deg] text-[30px] font-bold leading-[1.02] text-[#1662f0] ${className}`}
    >
      {lines.map((text, index) => (
        <motion.span
          key={text}
          custom={index}
          variants={inkVariants}
          className="block w-fit"
          style={{ paddingLeft: `${index * 0.55}em` }}
        >
          {text}
        </motion.span>
      ))}
      <svg viewBox="0 0 160 20" fill="none" className="absolute -bottom-3 left-6 w-[150px]">
        <motion.path
          custom={lines.length}
          variants={underlineVariants}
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
   PAGE HERO
   Light hero with blobs, dot grids, a paper plane and an
   optional handwritten note. `title` is the h1 content (use
   <Accent large> for the blue word); `children` render under
   the copy, e.g. a stats band.
============================================================ */

export function PageHero({ crumb, parent, label, labelIcon, title, intro, actions, note, children }) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_100%)] pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      {/* background */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_30%,rgba(47,123,255,0.09),transparent_70%)]"
      />
      <span aria-hidden="true" className="pointer-events-none absolute -left-16 -top-24 h-[230px] w-[230px] rounded-full bg-[#e6effd]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 h-[180px] w-[180px] rounded-full bg-[linear-gradient(150deg,#1557e0,#4b93ff)]"
        style={{ animation: "cx-morph 16s ease-in-out infinite" }}
      />
      <span aria-hidden="true" className="pointer-events-none absolute -right-28 top-[38%] hidden h-[260px] w-[260px] rounded-full border border-[#1662f0]/20 md:block" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-[44%] hidden h-[170px] w-[170px] bg-[linear-gradient(150deg,#4b93ff,#1557e0)] opacity-80 md:block"
        style={{ animation: "cx-morph 18s ease-in-out infinite reverse" }}
      />
      <DotGrid cols={5} rows={4} gap={20} className="left-6 top-[300px] md:hidden xl:block" />
      <DotGrid cols={6} rows={3} gap={20} accent className="right-8 top-10" />

      <div className={CONTAINER}>
        {note && <HandNote lines={note} className="left-[2%] top-[120px] hidden xl:block" />}
        <PaperPlane planeScale={1.7} className="right-[4%] top-[60px] hidden w-[210px] lg:block" />

        <motion.div {...revealProps()} className="mx-auto max-w-[880px] text-center">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-1.5 text-[13px] text-[#7a88a6]">
            <Link to="/" className="transition-colors hover:text-[#1662f0]">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            {parent && (
              <>
                <Link to={parent.to} className="transition-colors hover:text-[#1662f0]">
                  {parent.label}
                </Link>
                <ChevronRight size={14} aria-hidden="true" />
              </>
            )}
            <span aria-current="page" className="font-medium text-[#1662f0]">
              {crumb}
            </span>
          </nav>

          <SectionLabel icon={labelIcon}>{label}</SectionLabel>

          <h1 className="mx-auto mt-6 text-[38px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0d1b3e] sm:text-[54px] lg:text-[64px]">
            {title}
          </h1>

          <p className="mx-auto mt-7 max-w-[620px] text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[17px]">
            {intro}
          </p>

          {actions && (
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">{actions}</div>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
}

/* ============================================================
   VALUE CARDS
   Icon tile, faint number, title and text; `columns` (3 or 4)
   across on wide screens. Items: { icon, title, text }.
============================================================ */

const VALUE_COLUMNS = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

export function ValueGrid({ items, columns = 4 }) {
  return (
    <motion.ul {...tiltGroup()} className={`mt-12 grid gap-5 sm:grid-cols-2 ${VALUE_COLUMNS[columns]}`}>
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.li key={item.title} variants={tiltVariants}>
            <div className={`group relative h-full p-6 hover:border-[#086FFD]/20 ${CARD}`}>
              <span className="absolute right-6 top-6 text-[30px] font-bold leading-none text-[#1662f0]/10">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`
                  grid
                  h-12
                  w-12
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
              <h3 className="mt-5 text-[17px] font-bold tracking-[-0.01em] text-[#0d1b3e]">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5b6b8c]">{item.text}</p>
            </div>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

/* ============================================================
   PROCESS STEPS
   Numbered cards joined by arrows that turn blue on hover.
   Phones get the icon beside the text. One row of 4 or 5 on
   wide screens. Items: { icon, title, text }.
============================================================ */

const STEP_COLUMNS = { 4: "lg:grid-cols-4 lg:gap-8", 5: "lg:grid-cols-5 lg:gap-7" };

export function ProcessSteps({ steps }) {
  return (
    <motion.ol {...tiltGroup(0.08)} className={`mt-12 grid gap-5 sm:grid-cols-2 ${STEP_COLUMNS[steps.length] ?? STEP_COLUMNS[4]}`}>
      {steps.map((step, index) => (
        <motion.li key={step.title} variants={tiltVariants} className="relative">
          <div
            className="
              group
              relative
              h-full
              overflow-hidden
              rounded-[22px]
              border
              border-[#0d1b3e]/[0.06]
              border-b-[3px]
              border-b-[#1662f0]
              bg-white
              p-5
              shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]
              transition-all
              duration-500
              hover:-translate-y-1.5
              hover:shadow-[0_30px_50px_-24px_rgba(22,98,240,0.7)]
              sm:px-6
              sm:pb-7
              sm:pt-6
            "
          >
            {/* blue fill that fades in on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,#3483ff,#0b55e3)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative flex items-center gap-4 sm:block sm:text-center">
              <span className="absolute right-0 top-0 rounded-full bg-[#eaf1fe] px-2.5 py-[3px] text-[12px] font-bold text-[#1662f0] transition-colors duration-500 group-hover:bg-white/20 group-hover:text-white sm:left-0 sm:right-auto">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="shrink-0 sm:flex sm:justify-center sm:pt-6">
                <StepIcon icon={step.icon} invertOnHover />
              </div>
              <div className="min-w-0 pr-10 sm:pr-0">
                <h3 className="text-[18px] font-bold text-[#0d1b3e] transition-colors duration-500 group-hover:text-white sm:mt-5">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-[#5b6b8c] transition-colors duration-500 group-hover:text-white/85 sm:mt-2">
                  {step.text}
                </p>
              </div>
            </div>
          </div>

          {/* arrow to the next step */}
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -right-[26px] top-[78px] z-10 hidden h-9 w-9 place-items-center rounded-full bg-[#1662f0] text-white shadow-[0_8px_18px_-6px_rgba(22,98,240,0.8)] ring-4 ring-[#f8fbff] lg:grid"
            >
              <ArrowRight size={16} strokeWidth={2.4} />
            </span>
          )}
        </motion.li>
      ))}
    </motion.ol>
  );
}

/* ============================================================
   FORM FIELDS
   A label above an input whose icon sits inside its left edge.
   Give inputs INPUT_CLASS plus a height (or padding for a
   textarea); selects add `appearance-none !pr-10` and a
   <SelectChevron />.
============================================================ */

export const INPUT_CLASS = `
  w-full
  rounded-[14px]
  border
  border-[#0d1b3e]/10
  bg-[#f6f9ff]
  pl-11
  pr-4
  text-[15px]
  text-[#0d1b3e]
  outline-none
  transition-all
  duration-300
  placeholder:text-[#0d1b3e]/35
  hover:border-[#1662f0]/30
  focus:border-[#1662f0]
  focus:bg-white
  focus:ring-4
  focus:ring-[#1662f0]/10
`;

export function FormField({ id, label, icon: Icon, optional = false, required = false, hint, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0d1b3e]">
        {label}
        {required && <span className="text-[#1662f0]" aria-hidden="true">*</span>}
        {optional && <span className="font-normal text-[#7a88a6]">(optional)</span>}
      </label>
      <div className="relative">
        <Icon
          size={18}
          strokeWidth={1.9}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-[16px] text-[#1662f0]/70"
        />
        {children}
      </div>
      {hint && <p className="mt-2 text-[12.5px] leading-5 text-[#7a88a6]">{hint}</p>}
    </div>
  );
}

export function SelectChevron() {
  return (
    <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-[17px] text-[#5b6b8c]" />
  );
}

/* ============================================================
   FAQ LIST
   Native <details> rows with a + that turns into ×.
   Items: { question, answer }.
============================================================ */

export function FaqList({ items }) {
  return (
    <motion.div {...tiltGroup(0.06)} className="mx-auto mt-12 max-w-[860px] space-y-3">
      {items.map((faq) => (
        <motion.details
          key={faq.question}
          variants={tiltVariants}
          className="group rounded-[20px] border border-[#0d1b3e]/[0.06] bg-white shadow-[0_14px_32px_-24px_rgba(15,23,42,0.35)] open:border-[#1662f0]/25"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-[16px] font-semibold text-[#0d1b3e] sm:p-6 sm:text-[17px] [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eaf2ff] text-[#1662f0] transition-all duration-300 group-open:rotate-45 group-open:bg-[#1662f0] group-open:text-white">
              <Plus size={17} strokeWidth={2.4} />
            </span>
          </summary>
          <p className="px-5 pb-5 text-[14.5px] leading-[1.7] text-[#5b6b8c] sm:px-6 sm:pb-6">{faq.answer}</p>
        </motion.details>
      ))}
    </motion.div>
  );
}

/* ============================================================
   CALL TO ACTION BAND
   `children` are the buttons (use the `light` variants).
============================================================ */

export function CtaBand({ label, title, text, children }) {
  return (
    <section className="relative bg-[#f6f9ff] pb-20 pt-4 sm:pb-24 lg:pb-28">
      <div className={CONTAINER}>
        <motion.div {...cardEntrance}>
          <BlueBand className="px-6 py-12 text-center sm:px-10 sm:py-14 lg:py-16">
            <SectionLabel light>{label}</SectionLabel>

            <h2 className="mx-auto mt-6 max-w-[760px] text-[32px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[44px] lg:text-[50px]">
              {title}
            </h2>

            <p className="mx-auto mt-5 max-w-[560px] text-[15px] leading-[1.7] text-white/80 sm:text-[16.5px]">
              {text}
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">{children}</div>
          </BlueBand>
        </motion.div>
      </div>
    </section>
  );
}
