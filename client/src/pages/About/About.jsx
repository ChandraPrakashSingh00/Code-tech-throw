import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ClipboardList,
  Cloud,
  Code2,
  Cpu,
  Eye,
  Flag,
  Layers3,
  Lightbulb,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  Smile,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import {
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import SEO, { SITE_URL } from "../../components/SEO/SEO";
import { organizationSchema } from "../../data/organizationSchema";
import { COMPANY } from "../../data/companyInfo";
import { revealProps } from "../../components/motion/Reveal";
import { Counter } from "../../components/motion/ScrollEffects";
import DotGrid from "../../components/motion/DotGrid";
import {
  Accent,
  BlueBand,
  CARD,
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
  StepIcon,
  ValueGrid,
  cardEntrance,
  tiltGroup,
  tiltVariants,
} from "../../components/page-kit/PageKit";

/* ============================================================
   ABOUT PAGE
   Same look as the home page sections (see PageKit).

   Hero (with the stats band) → Who we are → Our story and
   milestones → Mission & vision → Values → Technology →
   Approach → Call to action.
============================================================ */

const stats = [
  { value: "7+", label: "Projects Delivered", icon: BriefcaseBusiness },
  { value: "5+", label: "Happy Clients", icon: Smile },
  { value: "10+", label: "Technology Solutions", icon: Cpu },
  { value: "100%", label: "Commitment to Quality", icon: BadgeCheck },
];

const services = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "AI & Automation",
  "UI/UX Design",
  "Cloud Solutions",
];

const goalSteps = [
  { title: "Understand", text: "Understand the business and requirements." },
  { title: "Build", text: "Create the right digital solution." },
  { title: "Grow", text: "Optimize and scale for future growth." },
];

// one icon per timeline entry, in order; later entries fall back to the flag
const MILESTONE_ICONS = [Flag, Layers3];

const milestones = [
  ...COMPANY.timeline.map((item, index) => ({
    badge: item.date,
    title: item.title,
    text: item.description,
    icon: MILESTONE_ICONS[index] ?? Flag,
  })),
  {
    badge: "Udyam Registered",
    title: "Registered MSME (Udyam)",
    text: `CodeCPS Technologies is a registered MSME under Udyam Registration No. ${COMPANY.msmeRegistrationNo}.`,
    icon: Award,
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    text: "We continuously explore modern technologies to build smarter, simpler and better digital solutions.",
  },
  {
    icon: Users,
    title: "Client Focused",
    text: "Your business goals remain at the center of every product, website and software solution we create.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Driven",
    text: "We focus on clean development, reliable performance, security and long-term scalability.",
  },
  {
    icon: Rocket,
    title: "Built to Scale",
    text: "Our solutions are designed to grow with your business and adapt to changing requirements.",
  },
];

function brand(Icon, color) {
  return function BrandLogo({ size }) {
    return <Icon size={size} color={color} aria-hidden="true" />;
  };
}

const technologies = [
  { name: "React.js", logo: brand(SiReact, "#2bb6e8") },
  { name: "Node.js", logo: brand(SiNodedotjs, "#5fa04e") },
  { name: "MongoDB", logo: brand(SiMongodb, "#47A248") },
  { name: "Express.js", logo: brand(SiExpress, "#0d1b3e") },
  { name: "Next.js", logo: brand(SiNextdotjs, "#000000") },
  { name: "Tailwind CSS", logo: brand(SiTailwindcss, "#06B6D4") },
  { name: "AI", logo: brand(BrainCircuit, "#1662f0") },
  { name: "Cloud", logo: brand(Cloud, "#2d9cf0") },
];

const technologyFeatures = [
  {
    icon: Code2,
    title: "Clean Code",
    text: "Maintainable and scalable architecture built for long-term use.",
  },
  {
    icon: Zap,
    title: "Fast Performance",
    text: "Optimized digital experiences that remain fast across devices.",
  },
  {
    icon: ShieldCheck,
    title: "Secure",
    text: "Security-focused development practices throughout the product.",
  },
  {
    icon: Layers3,
    title: "Scalable",
    text: "Flexible architecture that can grow with your business.",
  },
];

const approach = [
  {
    icon: Search,
    title: "Understand",
    text: "We understand your business, goals, users and technical requirements.",
  },
  {
    icon: ClipboardList,
    title: "Plan",
    text: "We define the right technology, architecture, features and roadmap.",
  },
  {
    icon: Code2,
    title: "Build",
    text: "We design and develop the solution with continuous testing and refinement.",
  },
  {
    icon: Rocket,
    title: "Launch",
    text: "We deploy, optimize and support your product for long-term success.",
  },
];

function About() {
  return (
    <main style={DISPLAY_FONT} className="min-h-screen w-full overflow-x-hidden bg-white text-[#0d1b3e]">

      {/* =====================================================
          SEO
      ===================================================== */}

      <SEO
        title="About Us - Mission, Vision & Company Story"
        description="CodeCPS Technologies was founded on 22 August 2025 in Greater Noida West, UP. Learn our mission, vision, services and journey."
        keywords="about CodeCPS Technologies, software development company Greater Noida, custom software company, AI development company"
        path="/about"
        schema={[
          organizationSchema,
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${SITE_URL}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "About",
                item: `${SITE_URL}/about`,
              },
            ],
          },
        ]}
      />

      {/* =====================================================
          HERO + STATS
      ===================================================== */}

      <PageHero
        crumb="About Us"
        label="About CodeCPS Technologies"
        labelIcon={Sparkles}
        note={["Think Big", "Build Smart", "Grow Fast"]}
        title={
          <>
            We build digital solutions
            <br className="hidden sm:block" /> that move businesses <Accent large>forward.</Accent>
          </>
        }
        intro="CodeCPS Technologies is a modern technology company focused on building reliable, scalable and user-friendly digital products for businesses."
        actions={
          <>
            <PrimaryButton to="/contact">Start a Project</PrimaryButton>
            <SecondaryButton to="/service">Explore Services</SecondaryButton>
          </>
        }
      >
        <motion.div {...cardEntrance} className="mt-14 lg:mt-16">
          <BlueBand className="px-5 pb-8 pt-7 sm:px-8 lg:px-6 lg:pb-10">
            <SectionLabel light>Our Impact So Far</SectionLabel>

            <motion.div {...tiltGroup(0.1, 0.2)} className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 lg:mt-8 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={tiltVariants}
                  className={`flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 lg:px-6 ${index > 0 ? "lg:border-l lg:border-white/20" : ""}`}
                >
                  <RingIcon icon={stat.icon} />
                  <div className="min-w-0">
                    <p className="text-[34px] font-bold leading-none tracking-[-0.02em] sm:text-[38px] lg:text-[42px]">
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
          WHO WE ARE
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <DotGrid cols={4} rows={3} gap={20} className="right-5 top-6" />

        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
          <motion.div {...revealProps()}>
            <SectionLabel icon={Users} align="left">Who We Are</SectionLabel>
            <SectionHeading align="left" lead="Turning ideas into" accent="digital reality." />

            <p className="mt-6 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              At CodeCPS Technologies, we believe technology should solve real
              problems and create real business value.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              We combine thoughtful design, modern development practices and
              reliable engineering to create digital experiences that are
              simple to use, secure and built to scale.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/service"
                    className="
                      flex
                      items-center
                      gap-3
                      rounded-[14px]
                      border
                      border-[#0d1b3e]/[0.07]
                      bg-white
                      px-4
                      py-3
                      text-[14px]
                      font-medium
                      text-[#1d2a44]
                      shadow-[0_10px_24px_-20px_rgba(15,60,150,0.5)]
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:border-[#1662f0]/30
                      hover:text-[#1662f0]
                    "
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#eaf2ff] text-[#1662f0]">
                      <Check size={15} strokeWidth={2.6} />
                    </span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...cardEntrance}>
            <BlueBand className="p-7 sm:p-9">
              <RingIcon icon={Sparkles} />
              <h3 className="mt-6 text-[24px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px]">
                Technology that works for you.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                From websites and mobile applications to custom software,
                AI-powered automation and cloud solutions, we help businesses
                turn technology into measurable value.
              </p>

              <div className="mt-7 rounded-[18px] border border-white/20 bg-white/10 p-5 sm:p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/75">
                  Built around your goals
                </p>
                <p className="mt-2 text-[14px] leading-[1.65] text-white/85">
                  We don&apos;t believe in one-size-fits-all technology. Every
                  solution is planned around the specific needs, challenges and
                  future goals of the business.
                </p>

                <ol className="mt-5 grid gap-4 sm:grid-cols-3">
                  {goalSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3 sm:block">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[13px] font-bold text-[#1662f0]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="block sm:mt-3">
                        <span className="block text-[15px] font-semibold">{step.title}</span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-white/75">{step.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </BlueBand>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          OUR STORY + MILESTONES
      ===================================================== */}

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_100%)] py-16 sm:py-20 lg:py-24">
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[240px] w-[240px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-[220px] w-[220px] rounded-full bg-[#e6effd]" />
        <DotGrid cols={4} rows={4} gap={20} className="left-6 top-24 md:hidden xl:block" />

        <div className={CONTAINER}>
          <SectionHeader className="mx-auto max-w-[780px]" label="Our Story" icon={Flag} lead="Building technology" accent="with purpose.">
            CodeCPS Technologies was built around a simple idea: technology
            should be useful, reliable and accessible to businesses of every
            size. We work with startups, growing businesses and organizations
            to design and develop digital products that improve operations,
            customer experiences and business growth.
          </SectionHeader>

          <motion.ol
            {...tiltGroup(0.12)}
            className="mx-auto mt-12 grid max-w-[680px] gap-5 lg:mt-14 lg:max-w-[1100px] lg:grid-cols-3 lg:gap-8"
          >
            {milestones.map((item, index) => (
              <motion.li key={item.title} variants={tiltVariants} className="relative">
                <div className={`flex h-full flex-col border-b-[3px] border-b-[#1662f0] p-6 sm:p-7 ${CARD}`}>
                  <div className="flex items-center justify-between gap-4">
                    <StepIcon icon={item.icon} compact />
                    <span className="rounded-full bg-[#eaf1fe] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#1662f0]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold tracking-[-0.01em] text-[#0d1b3e]">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#5b6b8c]">{item.text}</p>
                </div>

                {/* arrow to the next milestone */}
                {index < milestones.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-[26px] top-[52px] z-10 hidden h-9 w-9 place-items-center rounded-full bg-[#1662f0] text-white shadow-[0_8px_18px_-6px_rgba(22,98,240,0.8)] ring-4 ring-white lg:grid"
                  >
                    <ArrowRight size={16} strokeWidth={2.4} />
                  </span>
                )}
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* =====================================================
          MISSION & VISION
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <DotGrid cols={5} rows={3} gap={20} className="right-6 top-20" />

        <div className={CONTAINER}>
          <SectionHeader label="What Drives Us" icon={Target} lead="Our mission &" accent="vision.">
            We are building a technology company focused on innovation,
            impact and long-term partnerships.
          </SectionHeader>

          <motion.div {...tiltGroup(0.12)} className="mx-auto mt-12 grid max-w-[1060px] gap-6 md:grid-cols-2">
            {/* mission — blue */}
            <motion.article
              variants={tiltVariants}
              className="
                relative
                overflow-hidden
                rounded-[24px]
                bg-[linear-gradient(150deg,#2f7bff,#0b4fd6)]
                p-7
                text-white
                shadow-[0_30px_60px_-30px_rgba(10,86,238,0.8)]
                sm:p-10
              "
            >
              <Target aria-hidden="true" size={180} strokeWidth={1} className="pointer-events-none absolute -bottom-10 -right-10 text-white/10" />
              <span className="relative grid h-14 w-14 place-items-center rounded-[16px] bg-white text-[#1662f0] shadow-[0_10px_22px_-8px_rgba(4,30,90,0.55)]">
                <Target size={24} strokeWidth={2} />
              </span>
              <h3 className="relative mt-6 text-[24px] font-bold tracking-[-0.02em] sm:text-[26px]">Our Mission</h3>
              <p className="relative mt-3 text-[15px] leading-[1.75] text-white/85 sm:text-[16px]">{COMPANY.mission}</p>
            </motion.article>

            {/* vision — white */}
            <motion.article
              variants={tiltVariants}
              className="
                relative
                overflow-hidden
                rounded-[24px]
                border
                border-[#0d1b3e]/[0.06]
                border-b-[3px]
                border-b-[#1662f0]
                bg-white
                p-7
                shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]
                sm:p-10
              "
            >
              <Eye aria-hidden="true" size={180} strokeWidth={1} className="pointer-events-none absolute -bottom-10 -right-10 text-[#1662f0]/[0.06]" />
              <span className="relative grid h-14 w-14 place-items-center rounded-[16px] bg-[linear-gradient(135deg,#086FFD,#3aa0ff)] text-white shadow-[0_10px_22px_-10px_rgba(8,111,253,0.8)]">
                <Eye size={24} strokeWidth={2} />
              </span>
              <h3 className="relative mt-6 text-[24px] font-bold tracking-[-0.02em] text-[#0d1b3e] sm:text-[26px]">Our Vision</h3>
              <p className="relative mt-3 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16px]">{COMPANY.vision}</p>
            </motion.article>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          VALUES
      ===================================================== */}

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_45%,#ffffff_100%)] py-16 sm:py-20 lg:py-24">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/3 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(61,134,255,0.12),transparent)]"
        />
        <DotGrid cols={4} rows={4} gap={20} accent className="bottom-14 right-6" />

        <div className={CONTAINER}>
          <SectionHeader label="Our Values" icon={Lightbulb} lead="What makes us" accent="different?">
            Our values guide the way we build products, work with clients and
            create long-term relationships.
          </SectionHeader>

          <ValueGrid items={values} />
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGY & EXPERTISE
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <span aria-hidden="true" className="pointer-events-none absolute -right-28 top-10 hidden h-[260px] w-[260px] rounded-full border border-[#1662f0]/20 md:block" />
        <DotGrid cols={5} rows={3} gap={20} className="bottom-6 right-6" />

        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <motion.div {...revealProps()}>
            <SectionLabel icon={Code2} align="left">Technology &amp; Expertise</SectionLabel>
            <SectionHeading align="left" breakAccent lead="Modern technology." accent="Powerful possibilities." />
            <p className="mt-6 max-w-[540px] text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              From frontend experiences to scalable backend systems, we use
              modern technologies and development practices to create reliable
              digital products.
            </p>

            <motion.ul {...tiltGroup(0.06, 0.1)} className="mt-8 grid max-w-[520px] grid-cols-4 gap-x-3 gap-y-5 sm:gap-x-5">
              {technologies.map(({ name, logo: Logo }) => (
                <motion.li key={name} variants={tiltVariants} className="flex flex-col items-center text-center">
                  <span className="grid h-[60px] w-[60px] place-items-center rounded-[18px] border border-[#0d1b3e]/[0.06] bg-white shadow-[0_14px_30px_-18px_rgba(15,60,150,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:h-[68px] sm:w-[68px]">
                    <Logo size={30} />
                  </span>
                  <span className="mt-2.5 text-[12.5px] font-semibold leading-tight text-[#1d2a44] sm:text-[13.5px]">{name}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.ul {...tiltGroup(0.1, 0.1)} className="grid gap-5 sm:grid-cols-2">
            {technologyFeatures.map((feature, index) => (
              <motion.li key={feature.title} variants={tiltVariants} className={index % 2 === 1 ? "sm:translate-y-8" : ""}>
                <div className={`h-full p-6 sm:p-7 ${CARD}`}>
                  {/* phones: icon beside the text; wider screens: icon on top */}
                  <div className="flex items-start gap-4 sm:block">
                    <StepIcon icon={feature.icon} compact />
                    <div className="min-w-0">
                      <h3 className="text-[17px] font-bold tracking-[-0.01em] text-[#0d1b3e] sm:mt-5">{feature.title}</h3>
                      <p className="mt-1.5 text-[14px] leading-[1.65] text-[#5b6b8c] sm:mt-2">{feature.text}</p>
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* =====================================================
          OUR APPROACH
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
          <SectionHeader label="Our Approach" icon={Settings} spin lead="Simple process." accent="Better results.">
            We keep every project clear, collaborative and focused on
            delivering meaningful business results.
          </SectionHeader>

          <ProcessSteps steps={approach} />
        </div>
      </section>

      {/* =====================================================
          CALL TO ACTION
      ===================================================== */}

      <CtaBand
        label="Let's Build Something Great"
        title={
          <>
            Have an idea?
            <br />
            Let&apos;s turn it into reality.
          </>
        }
        text="Tell us about your project and let's create a reliable digital solution that works for your business."
      >
        <PrimaryButton to="/contact" light>Start Your Project</PrimaryButton>
        <SecondaryButton to="/service" light>Explore Services</SecondaryButton>
      </CtaBand>

    </main>
  );
}

export default About;
