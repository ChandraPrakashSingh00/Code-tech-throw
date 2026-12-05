import { ArrowRight, BrainCircuit, Cloud, Code2, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import DevDashboard from "./DevDashboard";
import ShootingStars from "../motion/ShootingStars";
import useIntroDone from "../motion/useIntroDone";

/* ============================================================
   HERO
   Left: "Build / Automate / Scale", the headline with a drawn
   underline, intro text, two buttons and a row of four core
   services. Right: the live code editor dashboard (DevDashboard).
   Blue waves and dot grids sit in the corners.
============================================================ */

const FEATURES = [
  { icon: Code2, label: ["Custom", "Development"] },
  { icon: Smartphone, label: ["Mobile App", "Development"] },
  { icon: BrainCircuit, label: ["AI & ML", "Solutions"] },
  { icon: Cloud, label: ["Cloud & DevOps", "Solutions"] },
];

const DISPLAY_FONT = { fontFamily: "Outfit, Inter, sans-serif" };

// Copy blocks rise in one after another (paused while the intro plays).
const rise = (step) => ({
  animation: `cx-rise .9s cubic-bezier(.22,1,.36,1) ${0.1 + step * 0.09}s backwards`,
});

/* ---------- background decoration ---------- */
function DotGrid({ columns, rows, className }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{
        width: columns * 22,
        height: rows * 22,
        backgroundImage: "radial-gradient(#3b82f6 1.6px, transparent 1.8px)",
        backgroundSize: "22px 22px",
        opacity: 0.55,
      }}
    />
  );
}

function Waves() {
  return (
    <>
      {/* bottom-left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 hidden w-[15vw] max-w-[240px] lg:block"
      >
        <path d="M0 50 C60 20 130 18 200 44 C260 66 310 90 360 120 H0 Z" fill="url(#hero-wave-a)" />
      </svg>

      {/* bottom-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 170"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 w-[44vw] max-w-[460px] sm:w-[26vw]"
      >
        {/* shared with the bottom-left wave, which is hidden on small
            screens (a gradient inside a hidden SVG doesn't paint) */}
        <defs>
          <linearGradient id="hero-wave-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1f6bff" />
            <stop offset="100%" stopColor="#9cc4ff" />
          </linearGradient>
        </defs>
        <path d="M0 170 C90 150 160 100 250 70 C340 40 430 40 520 0 V170 Z" fill="#dbe8ff" opacity="0.7" />
        <path d="M80 170 C170 150 230 112 310 92 C390 72 450 68 520 40 V170 Z" fill="url(#hero-wave-a)" />
      </svg>
    </>
  );
}

function HeroSection() {
  const introDone = useIntroDone();

  return (
    <main className="w-full overflow-x-hidden bg-white text-[#0d1b3e]">
      <section
        id="home"
        className="relative overflow-hidden bg-white"
      >
        {/* =====================================================
            BACKGROUND
        ===================================================== */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_45%,rgba(47,123,255,0.09),transparent_70%)]"
        />
        <Waves />
        <DotGrid columns={3} rows={5} className="left-2 top-[34%] hidden md:block" />
        <DotGrid columns={7} rows={4} className="right-6 top-10 hidden md:block" />
        <ShootingStars contained count={2} />

        {/* =====================================================
            HERO CONTENT
        ===================================================== */}
        <div
          className="
            relative
            z-10
            mx-auto
            grid
            w-full
            max-w-[1320px]
            items-center
            gap-10
            px-5
            pb-14
            pt-10
            sm:px-8
            md:pt-12
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-6
            lg:px-12
            lg:pb-16
            xl:px-16
            xl:pt-14
          "
        >
          {/* =====================================================
              LEFT CONTENT
          ===================================================== */}
          <div className="relative z-20 mx-auto w-full max-w-[620px] lg:mx-0">
            {/* EYEBROW */}
            <div style={rise(0)} className="flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#1662f0]" />
              <p
                className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-[#0d1b3e] sm:text-[13px]"
                style={DISPLAY_FONT}
              >
                Build <span className="mx-1.5 text-[#0d1b3e]/60">/</span>{" "}
                <span className="text-[#1662f0]">Automate</span>{" "}
                <span className="mx-1.5 text-[#0d1b3e]/60">/</span> Scale
              </p>
            </div>

            {/* HEADING */}
            <h1
              style={{ ...DISPLAY_FONT, ...rise(1), fontSize: "clamp(36px, 4.3vw, 66px)" }}
              className="mt-5 font-semibold leading-[1.02] tracking-[-0.02em] text-[#0d1b3e]"
            >
              Technology
              <br />
              that builds your
              <br />
              <span className="relative inline-block">
                <span className="bg-[linear-gradient(90deg,#1157ea,#3d8bff)] bg-clip-text text-transparent">
                  tomorrow.
                </span>
                {/* hand-drawn underline */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 340 34"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.18em] left-0 h-[0.32em] w-[100%] overflow-visible"
                >
                  <motion.path
                    d="M4 24 C70 10 170 4 336 10"
                    fill="none"
                    stroke="#1662f0"
                    strokeWidth="7"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={introDone ? { pathLength: 1 } : undefined}
                    transition={{ delay: 0.9, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
                  />
                  <motion.path
                    d="M120 30 C190 22 250 20 310 22"
                    fill="none"
                    stroke="#1662f0"
                    strokeOpacity="0.55"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={introDone ? { pathLength: 1 } : undefined}
                    transition={{ delay: 1.35, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                  />
                </svg>
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p
              style={{ ...DISPLAY_FONT, ...rise(2) }}
              className="mt-6 max-w-[540px] text-[15px] leading-[1.7] text-[#4b5875] sm:text-[16.5px]"
            >
              We build scalable web applications, mobile apps, automation systems,
              and custom software solutions for startups and growing companies
              worldwide.
            </p>

            {/* BUTTONS */}
            <div style={rise(3)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                to="/contact"
                style={DISPLAY_FONT}
                className="
                  cx-shine
                  group
                  inline-flex
                  h-[50px]
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-[#0b63f6]
                  px-7
                  text-[15.5px]
                  font-medium
                  text-white
                  shadow-[0_16px_34px_-14px_rgba(11,99,246,0.85)]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#0954d4]
                "
              >
                Start a Project
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="#services"
                style={DISPLAY_FONT}
                className="
                  group
                  inline-flex
                  h-[50px]
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  border-[1.5px]
                  border-[#0b63f6]
                  bg-white
                  px-7
                  text-[15.5px]
                  font-medium
                  text-[#0b63f6]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#0b63f6]/[0.05]
                "
              >
                Explore Services
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* CORE SERVICES ROW */}
            {/* 2 × 2 grid, one divided row on wide screens */}
            <div
              style={rise(4)}
              className="mt-9 grid grid-cols-2 gap-x-4 gap-y-5 xl:flex xl:flex-nowrap xl:items-center xl:gap-0"
            >
              {FEATURES.map(({ icon: Icon, label }, index) => (
                <div
                  key={label.join(" ")}
                  className={`flex items-center gap-2.5 xl:px-3 xl:first:pl-0 ${index > 0 ? "xl:border-l xl:border-[#0d1b3e]/10" : ""}`}
                >
                  <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-[#eaf2ff] text-[#1662f0] xl:h-[42px] xl:w-[42px]">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <span style={DISPLAY_FONT} className="whitespace-nowrap text-[14px] leading-[1.3] text-[#1d2a44] xl:text-[13px]">
                    {label[0]}
                    <br />
                    {label[1]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* =====================================================
              RIGHT CODE DASHBOARD
          ===================================================== */}
          {/* reaches into the side padding on phones so the editor text stays readable */}
          <div className="relative z-10 mx-auto w-full max-w-[680px] max-sm:-mx-3 max-sm:w-[calc(100%+1.5rem)]">
            <DevDashboard />
          </div>
        </div>
      </section>
    </main>
  );
}

export default HeroSection;
