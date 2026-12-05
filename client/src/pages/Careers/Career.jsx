import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Clock3,
  Code2,
  Handshake,
  HeartHandshake,
  Layers3,
  MapPin,
  MessageCircle,
  Palette,
  PenTool,
  Rocket,
  Send,
  TrendingUp,
  Users,
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { COMPANY } from "../../data/companyInfo";
import { revealProps } from "../../components/motion/Reveal";
import { Counter } from "../../components/motion/ScrollEffects";
import DotGrid from "../../components/motion/DotGrid";
import {
  Accent,
  BlueBand,
  CONTAINER,
  CtaBand,
  DISPLAY_FONT,
  PageHero,
  PrimaryButton,
  ProcessSteps,
  RingIcon,
  SecondaryButton,
  SectionHeader,
  SectionHeading,
  SectionLabel,
  cardEntrance,
  tiltGroup,
  tiltVariants,
} from "../../components/page-kit/PageKit";

/* ============================================================
   CAREERS PAGE
   Same look as the home page sections (see PageKit).

   Hero (with team stats) → Life at CodeCPS + why join →
   Open positions → Hiring process → "Don't see your role?".
   Applying opens an email to the company with the role in the
   subject line.
============================================================ */

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    department: "Engineering",
    location: "India · Remote",
    type: "Full-time",
    experience: "1–3 Years",
    description:
      "We're looking for a passionate Frontend Developer who can build fast, responsive and beautiful web experiences using modern frontend technologies.",
    skills: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Git"],
  },
  {
    id: 2,
    title: "Backend Developer",
    department: "Engineering",
    location: "India · Remote",
    type: "Full-time",
    experience: "1–3 Years",
    description:
      "Join our engineering team to design scalable APIs, backend systems and reliable services that power modern digital products.",
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
  },
  {
    id: 3,
    title: "UI/UX Designer",
    department: "Design",
    location: "India · Remote",
    type: "Full-time",
    experience: "1–3 Years",
    description:
      "We're looking for a creative UI/UX Designer who enjoys solving real user problems and turning ideas into simple, intuitive digital experiences.",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping", "Design Systems"],
  },
  {
    id: 4,
    title: "Full Stack Developer",
    department: "Engineering",
    location: "India · Remote",
    type: "Full-time",
    experience: "2–4 Years",
    description:
      "Work across frontend and backend to create production-ready applications while collaborating closely with designers and product teams.",
    skills: ["React.js", "Node.js", "MongoDB", "REST APIs", "JavaScript"],
  },
];

const DEPARTMENT_ICONS = { Engineering: Code2, Design: Palette };

const applyLink = (subject) => `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}`;
const resumeLink = applyLink("General Job Application");

const stats = [
  { value: String(jobs.length), label: "Open Positions", icon: BriefcaseBusiness },
  { value: "100%", label: "Team Focused", icon: Users },
  { value: "Growing", label: "Fast Moving Team", icon: TrendingUp },
  { value: "Modern", label: "Tech Stack", icon: Layers3 },
];

const benefits = [
  {
    icon: Rocket,
    title: "Meaningful Work",
    text: "Work on real products and challenging projects that create measurable value for businesses.",
  },
  {
    icon: Users,
    title: "Great Team",
    text: "Collaborate with talented, supportive people who believe in sharing knowledge and growing together.",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    text: "Learn and work with modern tools, frameworks and technologies used to build scalable digital products.",
  },
  {
    icon: HeartHandshake,
    title: "Growth & Learning",
    text: "We encourage continuous learning, ownership and opportunities to develop both technical and professional skills.",
  },
];

const hiringSteps = [
  {
    icon: Send,
    title: "Apply",
    text: "Send us your application with your resume, portfolio and a little information about yourself.",
  },
  {
    icon: MessageCircle,
    title: "Initial Conversation",
    text: "We'll have a quick conversation to understand your experience, goals and expectations.",
  },
  {
    icon: PenTool,
    title: "Technical / Design Round",
    text: "Depending on the role, you'll complete a practical discussion or task related to your expertise.",
  },
  {
    icon: Handshake,
    title: "Final Discussion",
    text: "Meet the team, discuss the role in detail and explore how we can work together.",
  },
];

/* ============================================================
   JOB CARD
============================================================ */

function JobCard({ job }) {
  const Icon = DEPARTMENT_ICONS[job.department] ?? BriefcaseBusiness;

  return (
    <motion.li variants={tiltVariants} className="h-full">
      <article
        className="
          group
          relative
          flex
          h-full
          flex-col
          overflow-hidden
          rounded-[24px]
          border
          border-[#0d1b3e]/[0.06]
          bg-white
          p-6
          shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]
          transition-all
          duration-300
          hover:-translate-y-1.5
          hover:border-[#1662f0]/25
          hover:shadow-[0_30px_56px_-26px_rgba(8,111,253,0.45)]
          sm:p-8
        "
      >
        {/* corner wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px -right-px h-20 w-36 text-[#eaf2ff] transition-colors duration-500 group-hover:text-[#cfe0ff]"
        >
          <path d="M160 0 C 122 52, 64 80, 0 96 H160 Z" fill="currentColor" />
        </svg>

        <div className="relative flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)] text-white shadow-[0_14px_26px_-10px_rgba(22,98,240,0.8)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <Icon size={24} strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#eaf1fe] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#1662f0]">
                {job.department}
              </span>
              <span className="rounded-full bg-[#f1f4f9] px-3 py-1 text-[11.5px] font-semibold text-[#5b6b8c]">
                {job.experience}
              </span>
            </div>
            <h3 className="mt-2.5 text-[21px] font-bold leading-tight tracking-[-0.02em] text-[#0d1b3e] sm:text-[22px]">
              {job.title}
            </h3>
          </div>
        </div>

        <div className="relative mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] font-medium text-[#5b6b8c]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} className="text-[#1662f0]" />
            {job.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 size={15} className="text-[#1662f0]" />
            {job.type}
          </span>
        </div>

        <p className="relative mt-4 text-[14.5px] leading-[1.7] text-[#5b6b8c]">{job.description}</p>

        <p className="relative mt-5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7a88a6]">Key Skills</p>
        <ul className="relative mt-2.5 flex flex-wrap gap-2">
          {job.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-[#0d1b3e]/[0.08] bg-[#f6f9ff] px-3 py-1 text-[12.5px] font-medium text-[#1d2a44]"
            >
              {skill}
            </li>
          ))}
        </ul>

        <div className="relative mt-auto pt-7">
          <a
            href={applyLink(`Job Application – ${job.title}`)}
            className="
              cx-shine
              inline-flex
              h-[46px]
              items-center
              gap-2.5
              rounded-full
              bg-[#0b63f6]
              px-6
              text-[14.5px]
              font-medium
              text-white
              shadow-[0_14px_30px_-14px_rgba(11,99,246,0.85)]
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[#0954d4]
            "
          >
            Apply for this position
            <Send size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </article>
    </motion.li>
  );
}

function Careers() {
  return (
    <main style={DISPLAY_FONT} className="min-h-screen w-full overflow-x-hidden bg-white text-[#0d1b3e]">
      <SEO
        title="Careers - Join Our Team"
        description="Explore career opportunities at CodeCPS Technologies. Join our team of developers, designers and engineers building smart software, web and AI solutions."
        keywords="CodeCPS careers, software developer jobs, tech jobs, IT company careers"
        path="/career"
      />

      {/* =====================================================
          HERO + STATS
      ===================================================== */}

      <PageHero
        crumb="Careers"
        label="Careers"
        labelIcon={BriefcaseBusiness}
        note={["Learn Daily", "Build Boldly", "Grow Together"]}
        title={
          <>
            Build your future
            <br /> with <Accent large>us.</Accent>
          </>
        }
        intro="Join a team of passionate people building meaningful digital experiences, solving real problems and creating technology that makes a difference."
        actions={
          <>
            <PrimaryButton href="#open-positions">View Open Positions</PrimaryButton>
            <SecondaryButton href={resumeLink}>Send Your Resume</SecondaryButton>
          </>
        }
      >
        <motion.div {...cardEntrance} className="mt-14 lg:mt-16">
          <BlueBand className="px-5 pb-8 pt-7 sm:px-8 lg:px-6 lg:pb-10">
            <SectionLabel light>Life at CodeCPS</SectionLabel>

            <motion.div {...tiltGroup(0.1, 0.2)} className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 lg:mt-8 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={tiltVariants}
                  className={`flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 lg:px-6 ${index > 0 ? "lg:border-l lg:border-white/20" : ""}`}
                >
                  <RingIcon icon={stat.icon} />
                  <div className="min-w-0">
                    <p className="text-[30px] font-bold leading-none tracking-[-0.02em] sm:text-[36px] lg:text-[38px]">
                      <Counter value={stat.value} />
                    </p>
                    <p className="mt-2 text-[14.5px] font-semibold leading-snug text-white/90">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </BlueBand>
        </motion.div>
      </PageHero>

      {/* =====================================================
          LIFE AT CODECPS + WHY JOIN US
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <DotGrid cols={4} rows={3} gap={20} className="right-5 top-6" />

        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
          <motion.div {...revealProps()}>
            <SectionLabel icon={Users} align="left">Life at CodeCPS</SectionLabel>
            <SectionHeading align="left" lead="Do your best work with a" accent="great team." />

            <p className="mt-6 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              We believe great products are built by curious, collaborative and
              passionate people. At CodeCPS, you&apos;ll have the opportunity to
              work on exciting projects, learn continuously and make a real
              impact.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              Whether you&apos;re an experienced professional or just starting
              your career, we want you to bring your ideas, creativity and
              unique perspective to the team.
            </p>

            <div className="mt-8">
              <PrimaryButton href="#open-positions">View Open Positions</PrimaryButton>
            </div>
          </motion.div>

          <motion.div {...cardEntrance}>
            <BlueBand className="p-7 sm:p-9">
              <SectionLabel light align="left">Why Join Us</SectionLabel>
              <h3 className="mt-5 text-[26px] font-bold leading-tight tracking-[-0.02em] sm:text-[30px]">
                More than just a job.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                We want you to grow with us, enjoy the work you do and have the
                freedom to bring your best ideas to life.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {benefits.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="rounded-[16px] border border-white/15 bg-white/10 p-4 sm:p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#1662f0]">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span className="mt-3 block text-[15.5px] font-semibold">{title}</span>
                    <span className="mt-1 block text-[13.5px] leading-[1.6] text-white/75">{text}</span>
                  </li>
                ))}
              </ul>
            </BlueBand>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          OPEN POSITIONS
      ===================================================== */}

      <section
        id="open-positions"
        className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_100%)] py-16 sm:py-20 lg:py-24"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[240px] w-[240px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-[220px] w-[220px] rounded-full bg-[#e6effd]" />
        <DotGrid cols={4} rows={4} gap={20} className="left-6 top-24 md:hidden xl:block" />

        <div className={CONTAINER}>
          <SectionHeader label="Open Positions" icon={BriefcaseBusiness} lead="Find your next" accent="opportunity.">
            Explore our current openings and find a role where your skills,
            ideas and ambitions can make an impact.
          </SectionHeader>

          <motion.ul {...tiltGroup(0.08)} className="mx-auto mt-12 grid max-w-[1100px] gap-6 md:grid-cols-2 lg:mt-14">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </motion.ul>
        </div>
      </section>

      {/* =====================================================
          HIRING PROCESS
      ===================================================== */}

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)] py-16 sm:py-20 lg:py-24">
        <span aria-hidden="true" className="pointer-events-none absolute -left-12 -top-20 h-[220px] w-[220px] rounded-full bg-[#e6effd]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-24 h-[170px] w-[170px] rounded-full bg-[linear-gradient(150deg,#1557e0,#4b93ff)]"
          style={{ animation: "cx-morph 16s ease-in-out infinite" }}
        />
        <DotGrid cols={4} rows={5} gap={20} className="right-5 top-[150px] md:hidden xl:block" />

        <div className={CONTAINER}>
          <SectionHeader label="Our Process" icon={Handshake} lead="A simple and transparent" accent="hiring process.">
            We keep our hiring process straightforward so you always know what
            to expect at every stage.
          </SectionHeader>

          <ProcessSteps steps={hiringSteps} />
        </div>
      </section>

      {/* =====================================================
          DON'T SEE YOUR ROLE?
      ===================================================== */}

      <CtaBand
        label="Don't See Your Role?"
        title="We're always looking for great people."
        text="Don't see a position that matches your skills? Send us your resume anyway. If we think there is a good fit, we'll get in touch."
      >
        <PrimaryButton href={resumeLink} light>Send Your Resume</PrimaryButton>
        <SecondaryButton href="#open-positions" light>Explore Open Positions</SecondaryButton>
      </CtaBand>
    </main>
  );
}

export default Careers;
