import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  Clock3,
  Code2,
  GraduationCap,
  Laptop,
  MapPin,
  Megaphone,
  MessageCircle,
  Palette,
  Plus,
  Rocket,
  Search,
  Send,
  Sparkles,
  Users,
  BrainCircuit,
  HelpCircle,
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { revealProps } from "../../components/motion/Reveal";
import { Counter } from "../../components/motion/ScrollEffects";
import DotGrid from "../../components/motion/DotGrid";
import {
  Accent,
  BlueBand,
  CONTAINER,
  CtaBand,
  DISPLAY_FONT,
  FaqList,
  PageHero,
  PrimaryButton,
  ProcessSteps,
  RingIcon,
  SecondaryButton,
  SectionHeader,
  SectionHeading,
  SectionLabel,
  ValueGrid,
  cardEntrance,
  tiltGroup,
  tiltVariants,
} from "../../components/page-kit/PageKit";

/* ============================================================
   INTERNSHIP PAGE
   Same look as the home page sections (see PageKit).

   Hero (with programme stats) → Start your journey + what
   you'll learn → What we offer → Available positions
   (accordion; "Apply" opens the application form with the
   position pre-selected) → Who can apply → How it works →
   FAQ → "Can't find your role?".
============================================================ */

const internshipPositions = [
  {
    id: 1,
    title: "Full Stack Developer Intern",
    department: "Engineering",
    location: "India · Remote",
    type: "Internship",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    description:
      "Work on real-world web applications and learn how modern frontend and backend technologies come together to build complete digital products.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
    responsibilities: [
      "Build responsive web interfaces using React.js.",
      "Develop backend APIs using Node.js and Express.js.",
      "Work with MongoDB and database-driven applications.",
      "Integrate frontend applications with REST APIs.",
      "Collaborate with developers on real-world projects.",
    ],
  },
  {
    id: 2,
    title: "Frontend Developer Intern",
    department: "Engineering",
    location: "India · Remote",
    type: "Internship",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    description:
      "Learn modern frontend development by building responsive, interactive and user-friendly interfaces using React.js and Tailwind CSS.",
    skills: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Git"],
    responsibilities: [
      "Develop reusable React components.",
      "Create responsive interfaces for web applications.",
      "Work with REST APIs and frontend integrations.",
      "Improve UI performance and user experience.",
      "Collaborate with designers and backend developers.",
    ],
  },
  {
    id: 3,
    title: "Backend Developer Intern",
    department: "Engineering",
    location: "India · Remote",
    type: "Internship",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    description:
      "Gain practical experience in backend development by building APIs, working with databases and understanding how scalable web applications are structured.",
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JavaScript", "Git"],
    responsibilities: [
      "Develop RESTful APIs using Node.js and Express.js.",
      "Work with MongoDB databases.",
      "Implement authentication and backend logic.",
      "Test and debug APIs and backend services.",
      "Work with frontend developers on API integrations.",
    ],
  },
  {
    id: 4,
    title: "React.js Developer Intern",
    department: "Engineering",
    location: "India · Remote",
    type: "Internship",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    description:
      "Build modern React applications while learning component architecture, state management, API integration and professional frontend workflows.",
    skills: ["React.js", "JavaScript", "Tailwind CSS", "React Router", "REST APIs", "GitHub"],
    responsibilities: [
      "Build reusable React components.",
      "Create responsive and accessible interfaces.",
      "Integrate APIs into React applications.",
      "Work with routing and application state.",
      "Maintain clean and scalable frontend code.",
    ],
  },
  {
    id: 5,
    title: "AI / ML Intern",
    department: "AI & Technology",
    location: "India · Remote",
    type: "Internship",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    description:
      "Explore AI-powered applications and practical machine learning concepts while working on technology-focused projects and intelligent product features.",
    skills: ["AI", "Machine Learning", "Python", "APIs", "Data Processing", "Git"],
    responsibilities: [
      "Explore practical AI and ML concepts.",
      "Work with AI APIs and intelligent application features.",
      "Experiment with data-driven solutions.",
      "Build small proof-of-concept AI projects.",
      "Collaborate with developers on AI-powered products.",
    ],
  },
  {
    id: 6,
    title: "UI/UX Design Intern",
    department: "Design",
    location: "India · Remote",
    type: "Internship",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    description:
      "Learn how to transform ideas into clean, intuitive and user-friendly digital experiences through research, wireframing and modern interface design.",
    skills: ["Figma", "UI Design", "UX Research", "Wireframing", "Prototyping", "Design Systems"],
    responsibilities: [
      "Create wireframes and high-fidelity designs.",
      "Design responsive web interfaces.",
      "Build reusable design components.",
      "Conduct basic UX research and analysis.",
      "Collaborate with developers to implement designs.",
    ],
  },
  {
    id: 7,
    title: "Digital Marketing Intern",
    department: "Marketing",
    location: "India · Remote",
    type: "Internship",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    description:
      "Gain practical experience in digital marketing by working on content, SEO, social media and online growth strategies for technology products.",
    skills: ["SEO", "Social Media", "Content", "Digital Marketing", "Analytics", "Canva"],
    responsibilities: [
      "Assist with SEO and content strategies.",
      "Create social media content and campaigns.",
      "Research industry trends and keywords.",
      "Track basic campaign performance.",
      "Support online brand growth initiatives.",
    ],
  },
];

const DEPARTMENT_ICONS = {
  Engineering: Code2,
  "AI & Technology": BrainCircuit,
  Design: Palette,
  Marketing: Megaphone,
};

const stats = [
  { value: String(internshipPositions.length), label: "Internship Roles", icon: BriefcaseBusiness },
  { value: "3–6", label: "Months", icon: Clock3 },
  { value: "Remote", label: "Flexible Mode", icon: Laptop },
  { value: "Certified", label: "On Completion", icon: Award },
];

const benefits = [
  {
    icon: BriefcaseBusiness,
    title: "Real Project Experience",
    text: "Work on practical projects and understand how technology is used to solve real business problems.",
  },
  {
    icon: Users,
    title: "Mentorship & Guidance",
    text: "Learn from experienced team members and receive guidance throughout your internship journey.",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    text: "Get hands-on exposure to modern tools, frameworks and development practices used in digital products.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Growth",
    text: "Strengthen your technical and professional skills through continuous learning and practical work.",
  },
  {
    icon: Award,
    title: "Internship Certificate",
    text: "Receive an internship certificate after successfully completing the internship program.",
  },
  {
    icon: Rocket,
    title: "Career Opportunity",
    text: "Build your portfolio, gain practical experience and create a stronger foundation for your career.",
  },
];

const learningPoints = [
  "Real-world project exposure",
  "Professional development workflow",
  "Git & GitHub collaboration",
  "API integration experience",
  "Responsive UI development",
  "Problem-solving skills",
  "Team collaboration",
  "Portfolio-ready projects",
];

const eligibility = [
  "Students pursuing BCA, B.Tech, MCA, B.Sc CS or related programs.",
  "Freshers looking for practical industry experience.",
  "Candidates with basic knowledge of their selected technology.",
  "Self-learners with personal projects or GitHub work.",
  "Candidates who are curious, consistent and willing to learn.",
  "Students looking to build a strong technical portfolio.",
];

const internshipSteps = [
  {
    icon: Send,
    title: "Apply",
    text: "Submit your application with your resume, skills and basic information.",
  },
  {
    icon: Search,
    title: "Screening",
    text: "Our team reviews your profile, skills, projects and overall interest.",
  },
  {
    icon: MessageCircle,
    title: "Discussion",
    text: "Shortlisted candidates may have a short technical or HR discussion.",
  },
  {
    icon: BadgeCheck,
    title: "Selection",
    text: "Selected candidates receive internship confirmation and onboarding details.",
  },
  {
    icon: Rocket,
    title: "Learn & Build",
    text: "Start learning, work on projects and grow your skills with the team.",
  },
];

const faqs = [
  {
    question: "What is the duration of the internship?",
    answer:
      "Our internship opportunities are generally available for 3–6 months depending on the position and program requirements.",
  },
  {
    question: "Is the internship remote?",
    answer:
      "Internship opportunities are primarily designed for remote participation. Specific working arrangements may vary depending on the role.",
  },
  {
    question: "Who can apply for the internship?",
    answer:
      "Students, freshers and self-learners with basic knowledge of their chosen field can apply. We value willingness to learn and practical ability.",
  },
  {
    question: "Will I receive an internship certificate?",
    answer:
      "Eligible interns who successfully complete the internship program can receive an internship certificate.",
  },
  {
    question: "Do I need prior industry experience?",
    answer:
      "No. These internships are designed to help students and freshers gain practical experience. Personal projects and basic technical knowledge can be helpful.",
  },
  {
    question: "How can I apply?",
    answer:
      "Choose a position from the Available Positions section and click Apply for this Internship. You will then be taken to the internship application form.",
  },
];

const resumeLink =
  "mailto:codecpstechnologies@gmail.com?subject=General%20Internship%20Application&body=Hello%20CodeCPS%20Technologies%2C%0A%0AI%20am%20interested%20in%20an%20internship%20opportunity%20at%20CodeCPS%20Technologies.%0A%0AName%3A%0APhone%3A%0AInternship%20Role%3A%0A%0AI%20have%20attached%20my%20resume%20for%20your%20consideration.%0A%0ARegards%2C";

/* ============================================================
   POSITION (accordion item)
============================================================ */

function PositionItem({ position, open, onToggle }) {
  const Icon = DEPARTMENT_ICONS[position.department] ?? BriefcaseBusiness;
  const panelId = `internship-${position.id}`;

  return (
    <motion.li
      variants={tiltVariants}
      className={`
        overflow-hidden
        rounded-[24px]
        border
        bg-white
        transition-all
        duration-300
        ${open
          ? "border-[#1662f0]/30 shadow-[0_30px_60px_-30px_rgba(8,111,253,0.5)]"
          : "border-[#0d1b3e]/[0.06] shadow-[0_18px_40px_-26px_rgba(15,23,42,0.28)] hover:border-[#1662f0]/25"}
      `}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-center gap-4 p-5 text-left sm:gap-5 sm:p-6"
      >
        <span
          className={`
            grid
            h-12
            w-12
            shrink-0
            place-items-center
            rounded-[14px]
            transition-colors
            duration-300
            sm:h-14
            sm:w-14
            sm:rounded-[16px]
            ${open
              ? "bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)] text-white shadow-[0_14px_26px_-10px_rgba(22,98,240,0.8)]"
              : "bg-[#eaf2ff] text-[#1662f0]"}
          `}
        >
          <Icon size={22} strokeWidth={1.9} />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#eaf1fe] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1662f0]">
              {position.department}
            </span>
            <span className="rounded-full bg-[#f1f4f9] px-2.5 py-0.5 text-[11px] font-semibold text-[#5b6b8c]">
              {position.experience}
            </span>
          </span>
          <span className="mt-2 block text-[18px] font-bold leading-tight tracking-[-0.01em] text-[#0d1b3e] sm:text-[20px]">
            {position.title}
          </span>
          <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium text-[#5b6b8c]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-[#1662f0]" />
              {position.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={14} className="text-[#1662f0]" />
              {position.duration}
            </span>
          </span>
        </span>

        <span
          className={`
            grid
            h-10
            w-10
            shrink-0
            place-items-center
            rounded-full
            transition-all
            duration-300
            ${open ? "rotate-45 bg-[#1662f0] text-white" : "bg-[#eaf2ff] text-[#1662f0] group-hover:bg-[#1662f0] group-hover:text-white"}
          `}
        >
          <Plus size={18} strokeWidth={2.4} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 border-t border-[#0d1b3e]/[0.06] p-5 sm:p-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
              <div>
                <p className="text-[14.5px] leading-[1.7] text-[#5b6b8c]">{position.description}</p>

                <dl className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    ["Internship Type", position.type],
                    ["Duration", position.duration],
                    ["Work Mode", "Remote"],
                  ].map(([term, value]) => (
                    <div key={term} className="rounded-[14px] bg-[#f6f9ff] p-3 sm:p-4">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7a88a6]">{term}</dt>
                      <dd className="mt-1 text-[13.5px] font-bold text-[#0d1b3e] sm:text-[14.5px]">{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7a88a6]">
                  Skills &amp; Technologies
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {position.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#0d1b3e]/[0.08] bg-[#f6f9ff] px-3 py-1 text-[12.5px] font-medium text-[#1d2a44]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[20px] bg-[linear-gradient(160deg,#f5f9ff,#eaf2ff)] p-5 sm:p-6">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1662f0]">
                  What You&apos;ll Work On
                </p>
                <ul className="mt-4 space-y-3">
                  {position.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-[14px] leading-snug text-[#1d2a44]">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#1662f0] text-white">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/internshipform"
                  state={{
                    position: {
                      id: position.id,
                      title: position.title,
                      department: position.department,
                      duration: position.duration,
                      location: position.location,
                    },
                  }}
                  className="
                    cx-shine
                    group/apply
                    mt-6
                    inline-flex
                    h-[48px]
                    w-full
                    items-center
                    justify-center
                    gap-2.5
                    rounded-full
                    bg-[#0b63f6]
                    px-6
                    text-[15px]
                    font-medium
                    text-white
                    shadow-[0_14px_30px_-14px_rgba(11,99,246,0.85)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#0954d4]
                  "
                >
                  Apply for this Internship
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover/apply:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

function Internship() {
  const [openPosition, setOpenPosition] = useState(internshipPositions[0].id);

  return (
    <main style={DISPLAY_FONT} className="min-h-screen w-full overflow-x-hidden bg-white text-[#0d1b3e]">
      <SEO
        title="Internship Opportunities - CodeCPS Technologies"
        description="Internship opportunities at CodeCPS Technologies: gain real-world experience in Full Stack, React.js, AI/ML, UI/UX and Digital Marketing."
        keywords="CodeCPS internship, software development internship, React internship, MERN internship, frontend internship, backend internship, AI internship, UI UX internship"
        path="/internship"
      />

      {/* =====================================================
          HERO + STATS
      ===================================================== */}

      <PageHero
        crumb="Internship"
        label="Internship Program"
        labelIcon={GraduationCap}
        note={["Real Projects", "Mentorship", "Certificate"]}
        title={
          <>
            Learn. Build.
            <br /> Grow with <Accent large>CodeCPS.</Accent>
          </>
        }
        intro="Start your professional journey with hands-on experience, real-world projects and mentorship from a growing technology team."
        actions={
          <>
            <PrimaryButton href="#open-positions">View Internships</PrimaryButton>
            <SecondaryButton href="#how-it-works">How It Works</SecondaryButton>
          </>
        }
      >
        <motion.div {...cardEntrance} className="mt-14 lg:mt-16">
          <BlueBand className="px-5 pb-8 pt-7 sm:px-8 lg:px-6 lg:pb-10">
            <SectionLabel light>Applications Open</SectionLabel>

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
          START YOUR JOURNEY + WHAT YOU'LL LEARN
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <DotGrid cols={4} rows={3} gap={20} className="right-5 top-6" />

        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
          <motion.div {...revealProps()}>
            <SectionLabel icon={Sparkles} align="left">Start Your Journey</SectionLabel>
            <SectionHeading align="left" lead="Turn your knowledge into" accent="real experience." />

            <p className="mt-6 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              An internship should be more than just a certificate. At CodeCPS
              Technologies, we focus on practical learning, real projects and
              helping you understand how technology is actually used in the
              industry.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              Whether you&apos;re building your first React application,
              learning backend development or exploring AI, you&apos;ll get an
              opportunity to learn, experiment and grow.
            </p>

            <div className="mt-8">
              <PrimaryButton href="#open-positions">View Internships</PrimaryButton>
            </div>
          </motion.div>

          <motion.div {...cardEntrance}>
            <BlueBand className="p-7 sm:p-9">
              <SectionLabel light align="left">What You&apos;ll Learn</SectionLabel>
              <h3 className="mt-5 text-[26px] font-bold leading-tight tracking-[-0.02em] sm:text-[30px]">
                Build skills that actually matter.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                Your internship experience should leave you with more than just
                a certificate. You&apos;ll gain practical knowledge, project
                experience and professional development habits.
              </p>

              <ol className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {learningPoints.map((point, index) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 rounded-[14px] border border-white/15 bg-white/10 px-3.5 py-3"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-[11.5px] font-bold text-[#1662f0]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13.5px] font-semibold leading-snug">{point}</span>
                  </li>
                ))}
              </ol>
            </BlueBand>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT WE OFFER
      ===================================================== */}

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_45%,#ffffff_100%)] py-16 sm:py-20 lg:py-24">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/3 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(61,134,255,0.12),transparent)]"
        />
        <DotGrid cols={4} rows={4} gap={20} accent className="bottom-14 right-6" />

        <div className={CONTAINER}>
          <SectionHeader label="What We Offer" icon={Award} lead="An internship designed for" accent="growth.">
            Learn from real work, receive guidance and develop the skills you
            need to move confidently into your professional career.
          </SectionHeader>

          <ValueGrid items={benefits} columns={3} />
        </div>
      </section>

      {/* =====================================================
          AVAILABLE POSITIONS
      ===================================================== */}

      <section
        id="open-positions"
        className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_100%)] py-16 sm:py-20 lg:py-24"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[240px] w-[240px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-[220px] w-[220px] rounded-full bg-[#e6effd]" />
        <DotGrid cols={4} rows={4} gap={20} className="left-6 top-24 md:hidden xl:block" />

        <div className={CONTAINER}>
          <SectionHeader label="Available Positions" icon={BriefcaseBusiness} lead="Find the right" accent="opportunity.">
            Choose a role that matches your interests and start building
            practical skills through real-world projects.
          </SectionHeader>

          <div className="mt-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-[13px] font-semibold text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Applications Open
            </span>
          </div>

          <motion.ul {...tiltGroup(0.06)} className="mx-auto mt-10 max-w-[1040px] space-y-4">
            {internshipPositions.map((position) => (
              <PositionItem
                key={position.id}
                position={position}
                open={openPosition === position.id}
                onToggle={() => setOpenPosition(openPosition === position.id ? null : position.id)}
              />
            ))}
          </motion.ul>
        </div>
      </section>

      {/* =====================================================
          WHO CAN APPLY
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <span aria-hidden="true" className="pointer-events-none absolute -right-28 top-10 hidden h-[260px] w-[260px] rounded-full border border-[#1662f0]/20 md:block" />

        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
          <motion.div {...revealProps()}>
            <SectionLabel icon={Users} align="left">Who Can Apply</SectionLabel>
            <SectionHeading align="left" lead="Curious minds," accent="welcome." />
            <p className="mt-6 max-w-[520px] text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              You don&apos;t need to know everything before you start. We value
              curiosity, consistency, problem-solving and the willingness to
              learn.
            </p>
          </motion.div>

          <motion.ul {...tiltGroup(0.07)} className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {eligibility.map((item) => (
              <motion.li
                key={item}
                variants={tiltVariants}
                className="flex gap-3 rounded-[18px] border border-[#0d1b3e]/[0.06] bg-white p-4 shadow-[0_14px_32px_-22px_rgba(15,23,42,0.3)] sm:p-5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)] text-white shadow-[0_8px_16px_-8px_rgba(22,98,240,0.8)]">
                  <Check size={15} strokeWidth={2.8} />
                </span>
                <span className="text-[14px] font-medium leading-snug text-[#1d2a44]">{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section
        id="how-it-works"
        className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6f9ff_100%)] py-16 sm:py-20 lg:py-24"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -left-12 -top-20 h-[220px] w-[220px] rounded-full bg-[#e6effd]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-24 h-[170px] w-[170px] rounded-full bg-[linear-gradient(150deg,#1557e0,#4b93ff)]"
          style={{ animation: "cx-morph 16s ease-in-out infinite" }}
        />
        <DotGrid cols={4} rows={5} gap={20} className="right-5 top-[150px] md:hidden xl:block" />

        <div className={CONTAINER}>
          <SectionHeader label="How It Works" icon={Rocket} lead="A simple path from application to" accent="experience.">
            We keep the internship selection process simple, transparent and
            focused on your learning potential.
          </SectionHeader>

          <ProcessSteps steps={internshipSteps} />
        </div>
      </section>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#f6f9ff] py-16 sm:py-20 lg:py-24">
        <DotGrid cols={4} rows={4} gap={20} accent className="bottom-10 right-6" />

        <div className={CONTAINER}>
          <SectionHeader label="Frequently Asked Questions" icon={HelpCircle} lead="Everything you need to" accent="know." />

          <FaqList items={faqs} />
        </div>
      </section>

      {/* =====================================================
          CAN'T FIND YOUR ROLE?
      ===================================================== */}

      <CtaBand
        label="Can't Find Your Role?"
        title="Send us your profile. Let's connect."
        text="Don't see an internship that matches your skills? You can still share your resume and portfolio with us for future opportunities."
      >
        <PrimaryButton href={resumeLink} light>Send Your Resume</PrimaryButton>
        <SecondaryButton to="/internshipform" light>Apply Now</SecondaryButton>
      </CtaBand>
    </main>
  );
}

export default Internship;
