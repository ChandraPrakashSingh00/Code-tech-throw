import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { RiDoubleQuotesR } from "react-icons/ri";
import { EASE, revealProps } from "../motion/Reveal";
import { useMediaQuery } from "../motion/ScrollEffects";
import DotGrid from "../motion/DotGrid";
import Swoosh from "../motion/Swoosh";

/* ============================================================
   CLIENT STORIES
   "Loved by businesses. Trusted by clients." header, a 3D
   carousel (active card in the middle, neighbours tilted
   towards it), arrows + dots, and a "trusted by" pill.

   Order matters: the first item starts in the middle, the
   second sits on the right and the last one on the left.
============================================================ */

const testimonials = [
  {
    id: 2,
    name: "Kshitij Kacker",
    role: "Founder",
    company: "Research Associate - IIT, Roorkee",
    image: "/testimonial/iit.jpg",
    review:
      "I had a project related to weather calculations and environmental data processing. CodeCPS Technologies understood the requirements well and developed a structured platform that made complex functionalities easy to use.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya Singh",
    role: "Marketing Manager",
    company: "DigitalEdge",
    image: "/testimonial/priya.jpg",
    review:
      "Working with CodeCPS Technologies was a great experience. Their team understood our requirements clearly and delivered a professional, reliable solution with excellent attention to detail.",
    rating: 5,
  },
  {
    id: 1,
    name: "Akhil Kumar",
    role: "Business Owner",
    company: "Vision",
    image: "/testimonial/akhil.jpg",
    imagePosition: "50% 22%",
    review:
      "I wanted a website for conducting different types of polls with a simple system for users and management. CodeCPS Technologies developed the platform according to my requirements perfectly.",
    rating: 5,
  },
];

const DISPLAY_FONT = { fontFamily: "Outfit, Inter, sans-serif" };
const AUTOPLAY_MS = 6500;
// Side arrows: just past the outer edge of the tilted side cards.
const ARROW_INSET = "calc(50% - var(--card-w) * 1.47 - 80px)";

/* ---------- helpers ---------- */

// Shortest signed distance from the active slide: -1 = left, 1 = right.
function slideOffset(index, active, count) {
  let offset = (index - active) % count;
  if (offset > count / 2) offset -= count;
  if (offset < -count / 2) offset += count;
  return offset;
}

/* ============================================================
   DECORATION
============================================================ */

function CornerWaves({ className, flip = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 200"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute bottom-0 ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <linearGradient id={`cx-wave-mid-${flip ? "r" : "l"}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8db6fb" />
          <stop offset="100%" stopColor="#cfe0fd" />
        </linearGradient>
        <linearGradient id={`cx-wave-front-${flip ? "r" : "l"}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2a74fb" />
          <stop offset="100%" stopColor="#6aa3ff" />
        </linearGradient>
      </defs>

      <path d="M0 34 C 70 26, 130 64, 180 112 C 228 158, 300 182, 420 200 L0 200 Z" fill="#dce8fd" />
      <path
        d="M0 84 C 56 76, 104 106, 146 148 C 182 182, 236 196, 310 200 L0 200 Z"
        fill={`url(#cx-wave-mid-${flip ? "r" : "l"})`}
      />
      <path
        d="M0 128 C 44 122, 84 146, 112 172 C 130 188, 152 198, 190 200 L0 200 Z"
        fill={`url(#cx-wave-front-${flip ? "r" : "l"})`}
      />
    </svg>
  );
}

// Looping hand-drawn arrow next to the heading.
function DoodleArrow() {
  const draw = (delay) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 100"
      fill="none"
      className="pointer-events-none absolute -right-[175px] -top-4 hidden w-[140px] text-[#1f6bff] lg:block"
    >
      <motion.path
        {...draw(0.7)}
        d="M4 90 C 26 94, 48 84, 62 70 C 72 60, 75 47, 67 46 C 58 45, 57 61, 70 63 C 88 65, 108 42, 127 14"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <motion.path
        {...draw(1.5)}
        d="M111 16 L129 10 L127 29"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================================================
   CARD PIECES
============================================================ */

function Avatar({ item, size = "lg" }) {
  const [failed, setFailed] = useState(false);
  const initials = item.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sizeClass =
    size === "lg"
      ? "h-[58px] w-[58px] ring-[3px] xl:h-[64px] xl:w-[64px]"
      : "h-10 w-10 ring-[3px]";

  return (
    <span
      className={`
        relative
        grid
        shrink-0
        place-items-center
        overflow-hidden
        rounded-full
        bg-[#e8f0fe]
        ring-white
        shadow-[0_8px_18px_-8px_rgba(13,27,62,0.45)]
        ${sizeClass}
      `}
    >
      {item.image && !failed ? (
        <img
          src={item.image}
          alt={size === "lg" ? `${item.name}` : ""}
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition: item.imagePosition ?? "50% 50%" }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-xs font-bold text-[#1662f0]">{initials}</span>
      )}
    </span>
  );
}

function Stars({ rating = 5, size = 16, play = false }) {
  const safe = Math.min(5, Math.max(0, Number(rating) || 0));

  return (
    <div className="flex items-center gap-[6px]" aria-label={`${safe} out of 5 stars`} role="img">
      {Array.from({ length: 5 }).map((_, index) => (
        <motion.span
          key={index}
          className="inline-flex"
          animate={
            play
              ? { scale: [0.3, 1.3, 1], opacity: [0.2, 1, 1] }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.5, delay: play ? 0.15 + index * 0.07 : 0, ease: EASE }}
        >
          <Star
            size={size}
            fill={index < safe ? "currentColor" : "none"}
            strokeWidth={1.4}
            className="text-[#1662f0]"
          />
        </motion.span>
      ))}
    </div>
  );
}

// Review text that types itself out while its card is the active one.
// The full text reserves the space so the card never changes height.
function TypingText({ text, play }) {
  const [count, setCount] = useState(text.length);

  useEffect(() => {
    if (!play) {
      setCount(text.length);
      return undefined;
    }

    setCount(0);
    let typed = 0;
    let timer;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        typed = Math.min(text.length, typed + 2);
        setCount(typed);
        if (typed >= text.length) window.clearInterval(timer);
      }, 22);
    }, 350);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [play, text]);

  const typing = count < text.length;

  return (
    <span className="relative block">
      <span aria-hidden="true" className="invisible">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, count)}
        {typing && (
          <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#1662f0] align-[-0.15em]" />
        )}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="shrink-0 text-[#1662f0]">
      <path
        d="M12 2.4 4.4 5.3v6c0 4.7 3.2 8.9 7.6 10.3 4.4-1.4 7.6-5.6 7.6-10.3v-6L12 2.4z"
        fill="currentColor"
      />
      <path
        d="m8.5 12.1 2.4 2.4 4.6-4.8"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================================================
   TESTIMONIAL CARD
============================================================ */

function TestimonialCard({ item, active, revealed, onSelect }) {
  return (
    <article
      onClick={active ? undefined : onSelect}
      className={`
        group
        relative
        flex
        h-full
        flex-col
        rounded-[22px]
        border-[1.5px]
        bg-white
        p-6
        transition-[border-color,box-shadow,transform]
        duration-500
        xl:p-7
        ${active
          ? "border-[#1662f0] shadow-[0_28px_60px_-26px_rgba(22,98,240,0.45),0_0_0_4px_rgba(22,98,240,0.06)] hover:-translate-y-1"
          : "cursor-pointer border-[#e3ebf8] shadow-[0_24px_50px_-30px_rgba(13,27,62,0.3)] hover:border-[#1662f0]/40"}
      `}
    >
      {/* ---------- person ---------- */}
      <div className="flex items-start gap-4">
        <Avatar item={item} />

        <div className="min-w-0 flex-1 pt-1.5">
          <h3 style={DISPLAY_FONT} className="text-[17px] font-semibold leading-tight text-[#0d1b3e] xl:text-[18px]">
            {item.name}
          </h3>
          <p className="mt-1 text-[12.5px] leading-snug text-[#5b6b8c] xl:text-[13px]">
            {item.role} · {item.company}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`
            grid
            h-9
            w-9
            shrink-0
            place-items-center
            rounded-[11px]
            transition-colors
            duration-500
            xl:h-10
            xl:w-10
            ${active
              ? "bg-[#1662f0] text-white shadow-[0_8px_18px_-8px_rgba(22,98,240,0.8)]"
              : "bg-[#e9f1ff] text-[#1662f0]"}
          `}
        >
          <RiDoubleQuotesR size={20} />
        </span>
      </div>

      {/* ---------- rating ---------- */}
      <div className="mt-5">
        <Stars rating={item.rating} size={17} play={active && revealed} />
      </div>

      {/* ---------- review ---------- */}
      <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-[#3a4766] xl:text-[14.5px]">
        <TypingText text={item.review} play={active && revealed} />
      </p>

      {/* ---------- footer ---------- */}
      <div className="mt-5 flex items-center gap-3 border-t border-[#e6edf7] pt-4">
        <ShieldIcon />
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5b6b8c]">
          Verified Client
        </span>
      </div>
    </article>
  );
}

/* ============================================================
   CAROUSEL CONTROLS
============================================================ */

function ArrowButton({ direction, onClick, className = "", style }) {
  const Icon = direction === "prev" ? ArrowLeft : ArrowRight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous testimonial" : "Next testimonial"}
      style={style}
      className={`
        grid
        h-12
        w-12
        shrink-0
        place-items-center
        rounded-full
        bg-white
        text-[#1662f0]
        shadow-[0_14px_34px_-14px_rgba(13,27,62,0.35),0_0_0_1px_rgba(22,98,240,0.06)]
        transition-all
        duration-300
        hover:scale-105
        hover:bg-[#1662f0]
        hover:text-white
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#1662f0]/50
        xl:h-[58px]
        xl:w-[58px]
        ${className}
      `}
    >
      <Icon size={22} strokeWidth={2.2} />
    </button>
  );
}

/* ============================================================
   TESTIMONIALS SECTION
============================================================ */

export default function Testimonials() {
  const count = testimonials.length;
  const reduceMotion = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1280px)");
  const roomy = useMediaQuery("(min-width: 700px)");

  const stageRef = useRef(null);
  const pannedAt = useRef(0);
  const inView = useInView(stageRef, { amount: 0.3 });
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false);
  const [paused, setPaused] = useState(false);

  // `previous` lets a card that wraps from one side to the other
  // swing round behind the active card instead of sliding across it.
  const [slide, setSlide] = useState({ active: 0, previous: 0 });
  const { active, previous } = slide;

  const goTo = useCallback(
    (next) => setSlide((current) => ({ active: (next + count) % count, previous: current.active })),
    [count]
  );
  const step = useCallback(
    (delta) =>
      setSlide((current) => ({
        active: (current.active + delta + count) % count,
        previous: current.active,
      })),
    [count]
  );

  useEffect(() => {
    if (inView) setRevealed(true);
  }, [inView]);

  // Entrance delays only apply to the first reveal.
  useEffect(() => {
    if (!revealed) return undefined;
    const timer = window.setTimeout(() => setSettled(true), 1300);
    return () => window.clearTimeout(timer);
  }, [revealed]);

  // Autoplay — restarts after every change, pauses on hover/focus
  // and while the carousel is off screen.
  useEffect(() => {
    if (!inView || paused || reduceMotion || count < 2) return undefined;
    const timer = window.setTimeout(() => step(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, inView, paused, reduceMotion, count, step]);

  const cardWidth = wide
    ? "min(400px, calc((100vw - 190px) / 2.95))"
    : "min(100%, 440px)";

  const placement = (offset) => {
    const side = Math.sign(offset);

    if (offset === 0) {
      return { x: "0%", rotateY: 0, scale: 1, opacity: 1 };
    }
    if (Math.abs(offset) === 1) {
      if (wide) return { x: `${side * 100}%`, rotateY: side * -14, scale: 0.92, opacity: 1 };
      return { x: `${side * 106}%`, rotateY: side * -10, scale: 0.9, opacity: roomy ? 0.5 : 0 };
    }
    return { x: `${side * 200}%`, rotateY: side * -20, scale: 0.8, opacity: 0 };
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <section
      id="testimonials"
      className="
        relative
        overflow-hidden
        bg-[linear-gradient(180deg,#f7faff_0%,#f1f6ff_100%)]
        pb-24
        pt-14
        sm:pb-28
        sm:pt-16
        lg:pb-32
        lg:pt-20
      "
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 -top-48 h-[440px] w-[440px] rounded-full bg-[#e6effd]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 -top-32 h-[290px] w-[290px] rounded-full bg-[linear-gradient(140deg,#b9d3fb,#e2ecfd)]"
        style={{ animation: "cx-morph 16s ease-in-out infinite" }}
      />

      <DotGrid cols={6} rows={4} className="left-5 top-[200px]" />
      <DotGrid cols={4} rows={4} className="right-5 top-[130px]" />
      <DotGrid cols={4} rows={4} className="bottom-[150px] right-4" />

      <CornerWaves className="left-0 h-[130px] w-[280px] sm:h-[200px] sm:w-[420px]" />
      <CornerWaves flip className="right-0 h-[100px] w-[210px] sm:h-[150px] sm:w-[310px]" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* =====================================================
            HEADER
        ===================================================== */}
        <motion.div {...revealProps()} className="text-center">
          <span
            style={DISPLAY_FONT}
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              border-[1.5px]
              border-[#1662f0]
              bg-white
              px-6
              py-2
              text-[12px]
              font-semibold
              uppercase
              tracking-[0.24em]
              text-[#1662f0]
              shadow-[0_8px_24px_-14px_rgba(22,98,240,0.5)]
              sm:px-7
              sm:text-[13px]
            "
          >
            <Star size={16} strokeWidth={2} />
            Client Stories
          </span>

          <h2
            style={DISPLAY_FONT}
            className="
              relative
              mx-auto
              mt-6
              w-fit
              text-[34px]
              font-bold
              leading-[1.08]
              tracking-[-0.03em]
              text-[#0d1b3e]
              sm:text-[46px]
              lg:text-[56px]
            "
          >
            Loved by businesses.
            <span className="relative mx-auto block w-fit">
              <span className="bg-[linear-gradient(90deg,#1157ea,#2f7cff)] bg-clip-text text-transparent">
                Trusted by clients.
              </span>
              <Swoosh className="-bottom-2 left-[15%] h-[12px] w-[64%] sm:-bottom-3 sm:h-[16px]" />
            </span>
            <DoodleArrow />
          </h2>

          <p
            style={DISPLAY_FONT}
            className="mx-auto mt-6 max-w-[660px] text-[15px] leading-relaxed text-[#5b6b8c] sm:text-[17px]"
          >
            Real experiences from businesses that trusted CodeCPS Technologies
            to build their digital products and grow their online presence.
          </p>
        </motion.div>

        {/* =====================================================
            CAROUSEL
        ===================================================== */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onKeyDown={handleKeyDown}
          onPointerEnter={(event) => event.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={(event) => event.pointerType === "mouse" && setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
          className="relative mt-12 lg:mt-14"
          style={{ "--card-w": cardWidth }}
        >
          <ArrowButton
            direction="prev"
            onClick={() => step(-1)}
            style={{ left: ARROW_INSET }}
            className="absolute top-1/2 z-20 hidden -translate-y-1/2 xl:grid"
          />
          <ArrowButton
            direction="next"
            onClick={() => step(1)}
            style={{ right: ARROW_INSET }}
            className="absolute top-1/2 z-20 hidden -translate-y-1/2 xl:grid"
          />

          {/* every card sits in the same grid cell, so the stage is
              as tall as the tallest card and they move with x only */}
          <motion.div
            ref={stageRef}
            onPanEnd={(_, info) => {
              pannedAt.current = Date.now();
              if (info.offset.x > 60) step(-1);
              if (info.offset.x < -60) step(1);
            }}
            className="grid items-stretch justify-items-center"
            style={{ perspective: 1800, touchAction: "pan-y" }}
          >
            {testimonials.map((item, index) => {
              const offset = slideOffset(index, active, count);
              const before = slideOffset(index, previous, count);
              const wraps = Math.abs(offset - before) > 1;
              const target = placement(offset);
              const visible = target.opacity > 0;

              let animate;
              if (!revealed) {
                animate = {
                  ...target,
                  y: 70,
                  rotateY: target.rotateY + Math.sign(offset) * -26,
                  scale: target.scale * 0.88,
                  opacity: 0,
                  filter: "blur(8px)",
                };
              } else if (wraps) {
                // swing round the back: shrink and fade at the middle
                const from = placement(before);
                animate = {
                  x: [from.x, "0%", target.x],
                  rotateY: [from.rotateY, 0, target.rotateY],
                  scale: [from.scale, 0.7, target.scale],
                  opacity: [from.opacity, 0, target.opacity],
                  y: 0,
                  filter: "blur(0px)",
                };
              } else {
                animate = { ...target, y: 0, filter: "blur(0px)" };
              }

              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={animate}
                  transition={{
                    duration: wraps ? 0.8 : 0.75,
                    ease: EASE,
                    delay: settled ? 0 : 0.1 + Math.abs(offset) * 0.15,
                  }}
                  role="group"
                  aria-hidden={!visible}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                  className="[grid-area:1/1]"
                  style={{
                    width: "var(--card-w)",
                    zIndex: offset === 0 ? 3 : wraps ? 1 : 2,
                    pointerEvents: visible ? "auto" : "none",
                  }}
                >
                  <TestimonialCard
                    item={item}
                    active={offset === 0}
                    revealed={revealed && !reduceMotion}
                    onSelect={() => {
                      // a swipe that ends on a side card is not a click
                      if (Date.now() - pannedAt.current > 250) goTo(index);
                    }}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* ---------- dots (+ arrows on small screens) ---------- */}
          <div className="mt-9 flex items-center justify-center gap-5">
            <ArrowButton direction="prev" onClick={() => step(-1)} className="xl:hidden" />

            <div className="flex items-center gap-3">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={index === active}
                  className={`
                    h-3
                    w-3
                    rounded-full
                    transition-all
                    duration-500
                    ${index === active
                      ? "scale-110 bg-[#1662f0] shadow-[0_0_0_4px_rgba(22,98,240,0.15)]"
                      : "bg-[#cddffb] hover:bg-[#9fc0f7]"}
                  `}
                />
              ))}
            </div>

            <ArrowButton direction="next" onClick={() => step(1)} className="xl:hidden" />
          </div>
        </div>

        {/* =====================================================
            TRUST PILL
        ===================================================== */}
        <motion.div {...revealProps(0.2)} className="mt-9 flex justify-center">
          <div
            className="
              inline-flex
              items-center
              gap-4
              rounded-full
              border
              border-white
              bg-[linear-gradient(90deg,#ffffff,#edf4ff)]
              py-2.5
              pl-3
              pr-6
              shadow-[0_18px_44px_-22px_rgba(22,98,240,0.45)]
              sm:gap-5
              sm:pl-4
              sm:pr-8
            "
          >
            <div className="flex -space-x-3">
              {testimonials.map((item) => (
                <Avatar key={item.id} item={item} size="sm" />
              ))}
            </div>

            <span aria-hidden="true" className="h-9 w-px bg-[#d4e1f5]" />

            <div>
              <Stars size={16} />
              <p style={DISPLAY_FONT} className="mt-1 text-[13px] text-[#5b6b8c] sm:text-[14px]">
                Trusted by growing businesses
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
