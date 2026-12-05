import { motion } from "framer-motion";
import { FileText, Star, Users, Zap } from "lucide-react";
import {
  SiDocker,
  SiFlutter,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { EASE, revealProps, tiltParent, tiltVariants } from "../motion/Reveal";
import { Counter } from "../motion/ScrollEffects";

/* ============================================================
   TECH STACK + STATS
   "Our Tech Stack" header, a row of nine technology tiles,
   then a blue band with four "built different" stats.
============================================================ */

const DISPLAY_FONT = { fontFamily: "Outfit, Inter, sans-serif" };

/* ---------- logos that need their own colours ---------- */
function FigmaLogo({ size }) {
  return (
    <svg viewBox="0 0 38 57" height={size} width={(size * 38) / 57} aria-hidden="true">
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
    </svg>
  );
}

function OpenAILogo({ size }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="#10A37F" aria-hidden="true">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

const brand = (Icon, color) => {
  const Logo = ({ size }) => <Icon size={size} color={color} aria-hidden="true" />;
  return Logo;
};

const STACK = [
  { name: "MySQL", logo: brand(SiMysql, "#00758F") },
  { name: "MongoDB", logo: brand(SiMongodb, "#47A248") },
  { name: "Tailwind CSS", logo: brand(SiTailwindcss, "#06B6D4") },
  { name: "Docker", logo: brand(SiDocker, "#2496ED") },
  { name: "Next.js", logo: brand(SiNextdotjs, "#000000") },
  { name: "React", logo: brand(SiReact, "#2bb6e8") },
  { name: "Flutter", logo: brand(SiFlutter, "#2d9cf0") },
  { name: "Figma", logo: FigmaLogo },
  { name: "OpenAI", logo: OpenAILogo },
];

const STATS = [
  { value: "9+", title: "Disciplines under one roof", note: "From web to AI, we do it all.", icon: Users },
  { value: "100%", title: "Senior talent on every project", note: "Experienced. Skilled. Committed.", icon: Star },
  { value: "24h", title: "Response to every enquiry", note: "We're always here for you.", icon: Zap },
  { value: "0", title: "Black-box status reports", note: "Total transparency, always.", icon: FileText, outline: true },
];

/* ---------- decoration ---------- */
function DotGrid({ className }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute hidden md:block ${className}`}
      style={{
        width: 5 * 20,
        height: 4 * 20,
        backgroundImage: "radial-gradient(#3b82f6 1.5px, transparent 1.7px)",
        backgroundSize: "20px 20px",
        opacity: 0.45,
      }}
    />
  );
}

function PillLabel({ children, light = false }) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span className={`h-px w-10 sm:w-20 ${light ? "bg-white/60" : "bg-[#1662f0]/50"}`} />
      <span
        style={DISPLAY_FONT}
        className={`
          rounded-full
          border-[1.5px]
          px-5
          py-1.5
          text-[11px]
          font-semibold
          uppercase
          tracking-[0.28em]
          sm:px-6
          sm:text-[12px]
          ${light
            ? "border-white/60 bg-white/10 text-white"
            : "border-[#1662f0] bg-white text-[#1662f0]"}
        `}
      >
        {children}
      </span>
      <span className={`h-px w-10 sm:w-20 ${light ? "bg-white/60" : "bg-[#1662f0]/50"}`} />
    </div>
  );
}

function StatIcon({ icon: Icon, outline = false }) {
  return (
    <span className="relative grid h-[64px] w-[64px] shrink-0 place-items-center lg:h-[66px] lg:w-[66px]">
      {/* glowing outer ring with a dot travelling round it */}
      <span className="absolute inset-0 rounded-full border-2 border-white/25 shadow-[0_0_24px_rgba(255,255,255,0.25)]" />
      <span
        aria-hidden="true"
        className="absolute inset-[-3px] rounded-full border-2 border-transparent border-t-white/70"
        style={{ animation: "cx-spin 6s linear infinite" }}
      />
      <span className="grid h-[46px] w-[46px] place-items-center rounded-full bg-[linear-gradient(145deg,#2f7bff,#0b4fd6)] text-white shadow-[inset_0_2px_6px_rgba(255,255,255,0.35),0_8px_18px_-6px_rgba(4,40,120,0.6)] lg:h-[48px] lg:w-[48px]">
        <Icon size={21} fill={outline ? "none" : "currentColor"} strokeWidth={outline ? 2 : 1.5} />
      </span>
    </span>
  );
}

function TechStatsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-[18%] hidden h-48 w-48 rounded-full bg-[linear-gradient(140deg,#1f6bff,#7fb2ff)] opacity-90 md:block"
        style={{ animation: "cx-morph 14s ease-in-out infinite" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-[14%] hidden h-56 w-56 rounded-full border border-[#1f6bff]/40 md:block"
      />
      <DotGrid className="right-10 top-10" />
      <DotGrid className="bottom-10 left-6" />
      <DotGrid className="bottom-6 right-10" />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-6">
        {/* =====================================================
            HEADER
        ===================================================== */}
        <motion.div {...revealProps()} className="text-center">
          <PillLabel>Our Tech Stack</PillLabel>

          <h2
            style={DISPLAY_FONT}
            className="mt-5 text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0d1b3e] sm:text-[36px] lg:text-[44px]"
          >
            The Modern Stack{" "}
            <span className="bg-[linear-gradient(90deg,#1157ea,#3d8bff)] bg-clip-text text-transparent">
              We Build On
            </span>
          </h2>

          <p style={DISPLAY_FONT} className="mx-auto mt-3 max-w-[640px] text-[15px] leading-relaxed text-[#4b5875] sm:text-[16px]">
            We use the latest and most reliable technologies to build fast,
            scalable and future-ready solutions.
          </p>
        </motion.div>

        {/* =====================================================
            TECH TILES
        ===================================================== */}
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={tiltParent(0.06, 0.1)}
          style={{ perspective: 1200 }}
          className="mx-auto mt-10 grid max-w-[1180px] grid-cols-3 gap-y-6 sm:grid-cols-5 lg:mt-12 lg:grid-cols-9"
        >
          {STACK.map(({ name, logo: Logo }, index) => (
            <motion.li
              key={name}
              variants={tiltVariants}
              className={`relative flex justify-center ${index > 0 ? "lg:before:absolute lg:before:left-0 lg:before:top-3 lg:before:h-[70px] lg:before:w-px lg:before:bg-[linear-gradient(180deg,transparent,#d5e0f2,transparent)] lg:before:content-['']" : ""}`}
            >
              <div className="group flex flex-col items-center gap-3">
                <span
                  className="
                    grid
                    h-[72px]
                    w-[72px]
                    place-items-center
                    rounded-[18px]
                    bg-white
                    shadow-[0_10px_28px_-12px_rgba(15,60,150,0.28),0_0_0_1px_rgba(15,60,150,0.04)]
                    transition-all
                    duration-300
                    group-hover:-translate-y-1.5
                    group-hover:shadow-[0_18px_34px_-12px_rgba(22,98,240,0.4)]
                    sm:h-[80px]
                    sm:w-[80px]
                  "
                >
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    <Logo size={38} />
                  </span>
                </span>
                <span style={DISPLAY_FONT} className="text-[13.5px] font-semibold text-[#0d1b3e] sm:text-[15px]">
                  {name}
                </span>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {/* =====================================================
            STATS BAND
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="
            relative
            mt-12
            overflow-hidden
            rounded-[26px]
            border
            border-white/30
            bg-[linear-gradient(100deg,#0a56ee_0%,#1a6dff_45%,#3a92ff_100%)]
            px-5
            pb-8
            pt-7
            shadow-[0_34px_70px_-34px_rgba(10,86,238,0.75),inset_0_1px_0_rgba(255,255,255,0.35)]
            sm:px-8
            lg:mt-14
            lg:px-6
            lg:pb-10
          "
        >
          {/* waves, light and sparkles inside the band */}
          <svg aria-hidden="true" viewBox="0 0 1300 260" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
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
          {[
            ["8%", "78%", 0],
            ["22%", "18%", 1.2],
            ["57%", "86%", 0.6],
            ["86%", "14%", 1.8],
            ["94%", "70%", 0.9],
          ].map(([left, top, delay]) => (
            <span
              key={left}
              aria-hidden="true"
              className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_white]"
              style={{ left, top, animation: `cx-glow 2.6s ease-in-out ${delay}s infinite` }}
            />
          ))}

          <div className="relative">
            <PillLabel light>Built Different From Day One</PillLabel>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={tiltParent(0.1, 0.2)}
              className="mt-7 grid gap-y-7 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4"
            >
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  variants={tiltVariants}
                  className={`flex items-center gap-4 lg:items-start lg:gap-3.5 lg:px-5 ${index > 0 ? "lg:border-l lg:border-white/20" : ""}`}
                >
                  <StatIcon icon={stat.icon} outline={stat.outline} />
                  <div style={DISPLAY_FONT} className="min-w-0 text-white">
                    <p className="text-[38px] font-bold leading-none tracking-[-0.02em] lg:text-[44px]">
                      <Counter value={stat.value} />
                    </p>
                    <p className="mt-2 text-[14.5px] font-semibold leading-snug lg:text-[13.5px] xl:text-[14px]">{stat.title}</p>
                    <p className="mt-1 text-[12.5px] text-white/75 lg:text-[12px]">{stat.note}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default TechStatsSection;
