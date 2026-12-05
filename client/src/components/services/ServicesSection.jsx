import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { services } from "../../data/services";
import { revealProps, tiltParent, tiltVariants } from "../motion/Reveal";
import { FanItem, useDesktopMotion, useFanProgress, useMediaQuery } from "../motion/ScrollEffects";
import DotGrid from "../motion/DotGrid";
import PaperPlane from "../motion/PaperPlane";
import Swoosh from "../motion/Swoosh";

/* ============================================================
   OUR SERVICES
   "Services built for modern businesses." header, then four
   numbered cards with glossy 3D icon tiles. One card is
   highlighted at a time: on desktop the highlight follows the
   mouse and moves on by itself, on smaller screens the cards
   become a swipeable row and the centred one is highlighted.
============================================================ */

const DISPLAY_FONT = { fontFamily: "Outfit, Inter, sans-serif" };
const AUTOPLAY_MS = 4500;
const FAN_OFFSET = ["start 0.95", "start 0.62"];

const useSvgId = (prefix) => `${prefix}${useId().replace(/:/g, "")}`;

/* ============================================================
   GLOSSY ICON GLYPHS
============================================================ */

function GlyphPaint({ id }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4d95ff" />
        <stop offset="55%" stopColor="#1f6bff" />
        <stop offset="100%" stopColor="#0b4fd6" />
      </linearGradient>
      <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

function WebGlyph() {
  const id = useSvgId("svc-web");
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <GlyphPaint id={id} />
      <rect x="4" y="10" width="56" height="44" rx="9" fill={`url(#${id})`} />
      <path d="M4 19a9 9 0 0 1 9-9h38a9 9 0 0 1 9 9v3H4z" fill="#0a3fb8" opacity="0.35" />
      <rect x="4" y="10" width="56" height="22" rx="9" fill={`url(#${id}-gloss)`} />
      <circle cx="12" cy="16" r="2" fill="#fff" />
      <circle cx="18.5" cy="16" r="2" fill="#fff" opacity="0.8" />
      <circle cx="25" cy="16" r="2" fill="#fff" opacity="0.6" />
      <rect x="42" y="14.5" width="12" height="3" rx="1.5" fill="#fff" opacity="0.7" />
      <path
        d="M24 31l-7 7 7 7M40 31l7 7-7 7M35.5 28.5l-7 19"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileGlyph() {
  const id = useSvgId("svc-app");
  const tiles = [14, 26, 38].flatMap((y) => [22, 33].map((x) => ({ x, y })));

  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <GlyphPaint id={id} />
      <rect x="15" y="2" width="34" height="60" rx="8.5" fill={`url(#${id})`} />
      <rect x="18.5" y="7" width="27" height="48" rx="4.5" fill="#0a3fb8" opacity="0.3" />
      <rect x="15" y="2" width="34" height="28" rx="8.5" fill={`url(#${id}-gloss)`} />
      {tiles.map(({ x, y }, index) => (
        <rect key={index} x={x} y={y} width="9" height="9" rx="2" fill="#fff" opacity={1 - index * 0.06} />
      ))}
      <rect x="28" y="57.5" width="8" height="2" rx="1" fill="#fff" opacity="0.75" />
    </svg>
  );
}

function DesignGlyph() {
  const id = useSvgId("svc-ui");
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <GlyphPaint id={id} />
      <path
        d="M31 7C17 7 6 17.5 6 31s10.5 25 24 25c3.6 0 5.5-2.6 5.5-5.4 0-3.4-2.8-4.2-2.8-7.4 0-3 2.5-5.2 5.8-5.2h6.6C51.6 38 58 32.4 58 24.8 58 14.6 46 7 31 7z"
        fill={`url(#${id})`}
      />
      <path d="M31 7C17 7 6 17.5 6 31h52c0-10-12-24-27-24z" fill={`url(#${id}-gloss)`} />
      <circle cx="17" cy="25" r="4.2" fill="#fff" />
      <circle cx="24.5" cy="15" r="4" fill="#fff" opacity="0.9" />
      <circle cx="36" cy="13.5" r="3.8" fill="#fff" opacity="0.85" />
      <circle cx="16" cy="37.5" r="3.8" fill="#fff" opacity="0.9" />
      {/* brush */}
      <path d="M31 44 L55 12" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <path d="M31 44 L55 12" stroke="#0d47c4" strokeWidth="5.4" strokeLinecap="round" />
      <path
        d="M28.4 40.6l5.2 3.9-3.2 4.2c-1.6 2.1-4.6 3.1-7.9 2.9 1-1.4 1.2-3.4 2-5.5.9-2.3 2.2-4.1 3.9-5.5z"
        fill="#0a3fb8"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShopGlyph() {
  const id = useSvgId("svc-shop");
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <GlyphPaint id={id} />
      <path
        d="M4 9h7l7 31.5h29"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 15h44l-4.6 18.4a3.5 3.5 0 0 1-3.4 2.6H17.8z" fill={`url(#${id})`} />
      <path d="M13 15h44l-2.6 10H15.2z" fill={`url(#${id}-gloss)`} />
      <path
        d="M18.5 25.5h34M25.5 18.5v14M34 18.5v14M42.5 18.5v14"
        stroke="#fff"
        strokeOpacity="0.75"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="48.5" r="4.6" fill={`url(#${id})`} />
      <circle cx="35" cy="48.5" r="4.6" fill={`url(#${id})`} />
      <circle cx="51" cy="47" r="10.5" fill={`url(#${id})`} stroke="#fff" strokeWidth="3" />
      <path
        d="M46 47.2l3.4 3.4 6.4-6.8"
        fill="none"
        stroke="#fff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Matched by service id; anything else falls back to its react-icon.
const GLYPHS = { 1: WebGlyph, 2: MobileGlyph, 3: DesignGlyph, 4: ShopGlyph };

/* ============================================================
   CARD PIECES
============================================================ */

function IconTile({ service, active }) {
  const Glyph = GLYPHS[service.id];
  const Fallback = service.icon;

  return (
    <div className="relative h-[90px] w-[112px] shrink-0">
      {/* glass plate with a darker edge underneath for depth */}
      <span className="absolute left-[5px] top-[11px] h-[76px] w-[82px] rounded-[22px] bg-[#c9dbf9]" />
      <span
        className="
          absolute
          left-0
          top-[4px]
          h-[76px]
          w-[82px]
          rounded-[22px]
          border
          border-white
          bg-[linear-gradient(150deg,#ffffff_0%,#edf3ff_50%,#d8e6fc_100%)]
          shadow-[0_18px_30px_-16px_rgba(22,98,240,0.55),inset_0_1px_0_#fff]
        "
      />

      {/* floating cubes */}
      <span
        className="absolute right-[14px] top-[8px] h-[18px] w-[18px] rounded-[5px] bg-[linear-gradient(145deg,#ffffff,#cfe0fc)] shadow-[0_6px_12px_-6px_rgba(22,98,240,0.55)]"
        style={{ animation: "cx-bob 5s ease-in-out infinite" }}
      />
      <span
        className="absolute right-[6px] top-[44px] h-[15px] w-[15px] rounded-[4px] bg-[linear-gradient(145deg,#a6c6fc,#5592f7)] shadow-[0_6px_12px_-6px_rgba(22,98,240,0.7)]"
        style={{ animation: "cx-bob 6s ease-in-out -2s infinite" }}
      />

      <span
        className={`
          absolute
          left-[10px]
          top-[12px]
          grid
          h-[62px]
          w-[62px]
          place-items-center
          text-[#1662f0]
          drop-shadow-[0_8px_10px_rgba(11,79,214,0.35)]
          transition-transform
          duration-500
          group-hover:-rotate-[5deg]
          ${active ? "-translate-y-1 scale-105" : ""}
        `}
      >
        {Glyph ? <Glyph /> : Fallback ? <Fallback size={38} /> : null}
      </span>
    </div>
  );
}

function CornerWave({ active }) {
  const id = useSvgId("svc-wave");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 120"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 right-0 h-[108px] w-[126px]"
    >
      <defs>
        <linearGradient id={`${id}-soft`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6effd" stopOpacity="0" />
          <stop offset="100%" stopColor="#dbe7fc" />
        </linearGradient>
        <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3d86ff" />
          <stop offset="100%" stopColor="#0b4fd6" />
        </linearGradient>
      </defs>
      <path d="M140 2 C 124 44, 96 66, 64 86 C 40 101, 20 112, 0 120 H140 Z" fill={`url(#${id}-soft)`} />
      <path
        d="M140 34 C 128 66, 106 86, 80 100 C 66 108, 52 115, 38 120 H140 Z"
        fill={`url(#${id}-blue)`}
        style={{
          opacity: active ? 1 : 0,
          transform: active ? "none" : "translate(18px, 18px)",
          transition: "opacity .5s ease, transform .6s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </svg>
  );
}

/* ============================================================
   SERVICE CARD
============================================================ */

function ServiceCard({ service, index, active, onActivate }) {
  return (
    <article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      style={DISPLAY_FONT}
      className={`
        group
        relative
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-[22px]
        border-2
        bg-white
        p-6
        transition-[border-color,box-shadow,transform]
        duration-500
        xl:p-7
        ${active
          ? "-translate-y-1.5 border-[#1662f0] shadow-[0_30px_60px_-28px_rgba(22,98,240,0.5)]"
          : "border-[#edf2fa] shadow-[0_24px_50px_-32px_rgba(13,27,62,0.3)]"}
      `}
    >
      {/* ---------- icon + number ---------- */}
      <div className="flex items-start justify-between gap-3">
        <IconTile service={service} active={active} />

        <span
          className={`
            grid
            h-[30px]
            min-w-[38px]
            place-items-center
            rounded-[10px]
            px-2
            text-[13px]
            font-semibold
            transition-colors
            duration-500
            ${active
              ? "bg-[#1662f0] text-white shadow-[0_8px_16px_-8px_rgba(22,98,240,0.9)]"
              : "bg-[#eaf1fe] text-[#1662f0]"}
          `}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* ---------- text ---------- */}
      <h3 className="mt-6 text-[19px] font-bold leading-snug tracking-[-0.01em] text-[#0d1b3e] xl:text-[20px]">
        {service.title}
      </h3>
      <p className="mt-3 text-[14px] leading-[1.75] text-[#5b6b8c] xl:text-[14.5px]">
        {service.description}
      </p>

      {/* ---------- action ---------- */}
      <div className="relative z-10 mt-auto pt-7">
        <Link
          to={service.path}
          aria-label={`Learn more about ${service.title}`}
          className={`
            group/btn
            inline-flex
            items-center
            gap-2.5
            rounded-full
            border-[1.5px]
            border-[#1662f0]
            px-5
            py-2
            text-[13px]
            font-semibold
            transition-all
            duration-300
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#1662f0]/40
            focus-visible:ring-offset-2
            ${active
              ? "bg-[#1662f0] text-white shadow-[0_10px_22px_-10px_rgba(22,98,240,0.85)]"
              : "bg-white text-[#1662f0] hover:bg-[#1662f0] hover:text-white"}
          `}
        >
          Learn More
          <ArrowRight size={16} strokeWidth={2.2} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
        </Link>
      </div>

      <CornerWave active={active} />

      {/* ---------- ••• ---------- */}
      <span aria-hidden="true" className="absolute bottom-6 right-6 flex gap-[5px]">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className={`h-[6px] w-[6px] rounded-full transition-colors duration-500 ${active ? "bg-white" : "bg-[#c6d6ef]"}`}
          />
        ))}
      </span>
    </article>
  );
}

/* ============================================================
   DECORATION
============================================================ */

function BottomLeftWaves() {
  const id = useSvgId("svc-bl");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 170"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-[110px] w-[240px] sm:h-[170px] sm:w-[360px]"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1557e0" />
          <stop offset="100%" stopColor="#5596ff" />
        </linearGradient>
      </defs>
      <path d="M0 6 C 56 20, 104 56, 146 108" stroke="#1662f0" strokeOpacity="0.45" strokeWidth="1.3" fill="none" />
      <path d="M0 58 C 70 62, 150 110, 230 148 C 262 162, 300 168, 360 170 L0 170 Z" fill="#d3e3fd" />
      <path d="M0 94 C 60 94, 118 124, 168 152 C 190 163, 215 168, 252 170 L0 170 Z" fill={`url(#${id})`} />
    </svg>
  );
}

/* ============================================================
   SERVICES SECTION
============================================================ */

function ServicesSection() {
  const count = services.length;
  const wide = useMediaQuery("(min-width: 1024px)");
  const fan = useDesktopMotion();
  const reduceMotion = useReducedMotion();

  // desktop: cards fan out of a stack as the row scrolls in;
  // smaller screens: they tilt up one after another
  const trackRef = useRef(null);
  // finish fanning out while the whole row is still on screen
  const fanProgress = useFanProgress(trackRef, FAN_OFFSET);
  const inView = useInView(trackRef, { amount: 0.4 });

  // the second card starts highlighted on desktop (as in the design);
  // the swipe row starts at the first one
  const [active, setActive] = useState(() =>
    window.matchMedia("(min-width: 1024px)").matches ? Math.min(1, count - 1) : 0
  );
  const [hovering, setHovering] = useState(false);

  // Desktop: the highlight moves on by itself until the visitor
  // points at a card.
  useEffect(() => {
    if (!wide || !inView || hovering || reduceMotion || count < 2) return undefined;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % count), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, wide, inView, hovering, reduceMotion, count]);

  // Small screens: the card closest to the middle of the row is active.
  const syncToScroll = useCallback(() => {
    const track = trackRef.current;
    if (wide || !track) return;

    const middle = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let distance = Infinity;
    Array.from(track.children).forEach((child, index) => {
      const gap = Math.abs(child.offsetLeft + child.offsetWidth / 2 - middle);
      if (gap < distance) {
        distance = gap;
        closest = index;
      }
    });
    setActive(closest);
  }, [wide]);

  useEffect(() => {
    syncToScroll();
  }, [syncToScroll]);

  const showCard = (index) => {
    const track = trackRef.current;
    if (wide || !track) {
      setActive(index);
      return;
    }
    const child = track.children[index];
    track.scrollTo({
      left: child.offsetLeft + child.offsetWidth / 2 - track.clientWidth / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="services"
      className="
        relative
        overflow-hidden
        bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)]
        pb-24
        pt-16
        sm:pb-28
        sm:pt-20
        lg:pb-28
        lg:pt-24
      "
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-32 h-[290px] w-[310px] rounded-full bg-[linear-gradient(150deg,#a9c9fb,#e1ecfd)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-28 h-[250px] w-[240px] bg-[linear-gradient(150deg,#1557e0,#4b93ff)]"
        style={{ animation: "cx-morph 16s ease-in-out infinite" }}
      />

      <DotGrid cols={5} rows={4} gap={20} accent className="left-[80px] top-[110px]" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[26px] top-[150px] hidden h-9 w-9 rounded-full bg-[radial-gradient(circle_at_35%_30%,#eef4ff,#bcd4fb)] lg:block"
        style={{ animation: "cx-float 7s ease-in-out infinite" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[210px] hidden h-[190px] w-[190px] rounded-full border border-[#1662f0]/45 bg-[radial-gradient(circle_at_25%_50%,rgba(214,229,253,0.7),transparent_65%)] md:block"
      />

      <BottomLeftWaves />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-4 h-[96px] w-[96px] rounded-full bg-[radial-gradient(circle_at_32%_30%,#9cc2ff,#1662f0_72%)] sm:h-[110px] sm:w-[110px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 hidden h-[200px] w-[200px] rounded-full border border-[#1662f0]/35 sm:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[118px] right-[10px] hidden h-2.5 w-2.5 rounded-full bg-[#1662f0] sm:block"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <PaperPlane className="-top-4 right-[3%] hidden w-[200px] lg:block xl:w-[220px]" />

        {/* =====================================================
            HEADER
        ===================================================== */}
        <motion.div {...revealProps()} className="text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-10 bg-[#1662f0]/50 sm:w-24" />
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
                px-5
                py-2
                text-[12px]
                font-medium
                uppercase
                tracking-[0.14em]
                text-[#1662f0]
                shadow-[0_8px_24px_-14px_rgba(22,98,240,0.5)]
                sm:px-6
                sm:text-[14px]
              "
            >
              <span aria-hidden="true" className="grid grid-cols-2 gap-[3px]">
                {[0, 1, 2, 3].map((dot) => (
                  <span key={dot} className="h-[7px] w-[7px] rounded-full bg-[#1662f0]" />
                ))}
              </span>
              Our Services
            </span>
            <span className="h-px w-10 bg-[#1662f0]/50 sm:w-24" />
          </div>

          <h2
            style={DISPLAY_FONT}
            className="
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
            Services built for
            <span className="relative mx-auto block w-fit">
              <span className="bg-[linear-gradient(90deg,#1157ea,#2f7cff)] bg-clip-text text-transparent">
                modern businesses.
              </span>
              <Swoosh className="-bottom-2 left-[16%] h-[12px] w-[58%] sm:-bottom-3 sm:h-[16px]" />
            </span>
          </h2>

          <p
            style={DISPLAY_FONT}
            className="mx-auto mt-6 max-w-[700px] text-[15px] leading-relaxed text-[#5b6b8c] sm:text-[17px]"
          >
            From strategy and design to development and cloud infrastructure,
            we create digital solutions that help your business move forward.
          </p>
        </motion.div>

        {/* =====================================================
            CARDS
        ===================================================== */}
        <motion.div
          ref={trackRef}
          onScroll={syncToScroll}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={(event) => event.pointerType === "mouse" && setHovering(false)}
          initial={fan ? false : "hidden"}
          whileInView={fan ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}
          variants={tiltParent(0.1)}
          style={{ perspective: 1400 }}
          className="
            relative
            -mx-5
            mt-10
            flex
            snap-x
            snap-mandatory
            gap-4
            overflow-x-auto
            px-5
            pb-8
            pt-3
            [scrollbar-width:none]
            sm:-mx-8
            sm:gap-5
            sm:px-8
            lg:mx-0
            lg:mt-14
            lg:grid
            lg:grid-cols-4
            lg:gap-6
            lg:overflow-visible
            lg:px-0
            lg:pb-2
            [&::-webkit-scrollbar]:hidden
          "
        >
          {services.map((service, index) => {
            const card = (
              <ServiceCard
                service={service}
                index={index}
                active={index === active}
                onActivate={() => wide && setActive(index)}
              />
            );
            const slot = "h-full w-[82%] shrink-0 snap-center sm:w-[46%] md:w-[42%] lg:w-auto";

            return fan ? (
              <FanItem
                key={service.id}
                progress={fanProgress}
                index={index}
                count={count}
                className={slot}
              >
                {card}
              </FanItem>
            ) : (
              <motion.div key={service.id} variants={tiltVariants} className={slot}>
                {card}
              </motion.div>
            );
          })}
        </motion.div>

        {/* =====================================================
            DOTS
        ===================================================== */}
        <motion.div {...revealProps(0.15)} className="mt-6 flex items-center justify-center gap-4 lg:mt-10">
          <span aria-hidden="true" className="h-px w-16 bg-[#d3e0f4] sm:w-24" />
          <div className="flex items-center gap-3">
            {services.map((service, index) => (
              <button
                key={service.id}
                type="button"
                onClick={() => showCard(index)}
                aria-label={`Highlight ${service.title}`}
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
          <span aria-hidden="true" className="h-px w-16 bg-[#d3e0f4] sm:w-24" />
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesSection;
