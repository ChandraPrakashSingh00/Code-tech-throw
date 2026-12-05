import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ClipboardList,
  Code2,
  LayoutGrid,
  Layers3,
  Megaphone,
  MessageCircle,
  Palette,
  Rocket,
  Search,
  SearchCheck,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { revealProps } from "../../components/motion/Reveal";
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
  ValueGrid,
  cardEntrance,
  tiltGroup,
  tiltVariants,
} from "../../components/page-kit/PageKit";

/* ============================================================
   SERVICES PAGE
   Same look as the home page sections (see PageKit).

   Hero (with quick links to each service) → What we do →
   All services → Why choose us → Approach → Call to action.
============================================================ */

const SERVICE_ICONS = {
  web: Code2,
  mobile: Smartphone,
  ecommerce: ShoppingCart,
  design: Palette,
  marketing: Megaphone,
  seo: SearchCheck,
  software: Layers3,
};

const services = [
  {
    id: "web-development",
    link: "/services/web-development",
    number: "01",
    type: "web",
    category: "Development",
    title: "Web Development",
    description:
      "Modern, responsive, and high-performance websites built to create a strong online presence and deliver a seamless experience across every device.",
    features: [
      "Business Websites",
      "React & Next.js",
      "Responsive Design",
      "Performance Optimized",
    ],
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    id: "mobile-app-development",
    link: "/services/app-development",
    number: "02",
    type: "mobile",
    category: "Mobile",
    title: "Mobile App Development",
    description:
      "Powerful and user-friendly mobile applications designed to help businesses engage customers and deliver reliable experiences on mobile devices.",
    features: [
      "Android Applications",
      "iOS Applications",
      "Cross-Platform Apps",
      "API Integration",
    ],
    tags: ["Android", "iOS", "Apps"],
  },
  {
    id: "ecommerce-development",
    link: "/services/e-commerce-development",
    number: "03",
    type: "ecommerce",
    category: "E-commerce",
    title: "E-commerce Development",
    description:
      "Conversion-focused online stores with smooth shopping experiences, secure payments, product management, and scalable e-commerce functionality.",
    features: [
      "Online Stores",
      "Product Management",
      "Payment Integration",
      "Order Management",
    ],
    tags: ["E-commerce", "Payments", "Store"],
  },
  {
    id: "ui-ux-design",
    link: "/services/uiuxdesign",
    number: "04",
    type: "design",
    category: "Design",
    title: "UI/UX Design",
    description:
      "Clean, intuitive, and engaging interfaces designed around your users to create memorable digital experiences and improve conversions.",
    features: [
      "UI Design",
      "UX Research",
      "Wireframing",
      "Interactive Prototypes",
    ],
    tags: ["UI Design", "UX", "Figma"],
  },
  {
    id: "digital-marketing",
    link: "/services/digitalmarketing",
    number: "05",
    type: "marketing",
    category: "Marketing",
    title: "Digital Marketing",
    description:
      "Result-driven digital marketing strategies that help businesses increase visibility, reach the right audience, generate leads, and grow online.",
    features: [
      "Social Media Marketing",
      "Google Ads",
      "Lead Generation",
      "Content Strategy",
    ],
    tags: ["Marketing", "Ads", "Social"],
  },
  {
    id: "performance-seo-optimization",
    link: "/services/performanceseooptimization",
    number: "06",
    type: "seo",
    category: "SEO",
    title: "Performance SEO Optimization",
    description:
      "Technical and performance-focused SEO solutions designed to improve search visibility, website speed, rankings, and organic traffic.",
    features: [
      "Technical SEO",
      "On-Page SEO",
      "Speed Optimization",
      "Search Visibility",
    ],
    tags: ["SEO", "Speed", "Google"],
  },
  {
    id: "custom-software",
    link: "/services/customsoftware",
    number: "07",
    type: "software",
    category: "Software",
    title: "Custom Software",
    description:
      "Tailored software solutions built around your unique business processes, workflows, and requirements to improve efficiency and support long-term growth.",
    features: [
      "Custom Applications",
      "Business Systems",
      "Workflow Solutions",
      "System Integration",
    ],
    tags: ["Custom", "Software", "Integration"],
  },
];

// what the services bring together (from the "What we do" copy)
const pillars = [
  { icon: Palette, title: "Thoughtful Design" },
  { icon: Code2, title: "Modern Technology" },
  { icon: Megaphone, title: "Digital Marketing" },
  { icon: Zap, title: "Performance Optimization" },
];

const benefits = [
  {
    icon: Code2,
    title: "Modern Technology",
    text: "Modern technologies and scalable architecture for reliable digital products.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    text: "Reliable development practices focused on stability, security, and quality.",
  },
  {
    icon: Zap,
    title: "Performance Focused",
    text: "Fast, responsive, and optimized digital experiences designed for real users.",
  },
  {
    icon: Layers3,
    title: "Built to Scale",
    text: "Flexible solutions that can grow and evolve alongside your business.",
  },
];

const approach = [
  {
    icon: Search,
    title: "Discover",
    text: "Understand your goals, audience, requirements, and business challenges.",
  },
  {
    icon: ClipboardList,
    title: "Plan",
    text: "Define the right strategy, technology, features, and project roadmap.",
  },
  {
    icon: Code2,
    title: "Build",
    text: "Design and develop the solution with continuous testing and refinement.",
  },
  {
    icon: Rocket,
    title: "Launch",
    text: "Deploy, optimize, and support your digital product for long-term growth.",
  },
];

/* ============================================================
   SERVICE CARD
   The whole card links to the service page; "Learn More" fills
   blue and the corner wave darkens when it is hovered.
============================================================ */

function ServiceCard({ service }) {
  const Icon = SERVICE_ICONS[service.type] ?? Code2;

  return (
    <motion.li variants={tiltVariants} className="h-full">
      <Link
        to={service.link}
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
          sm:p-7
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

        <div className="relative flex items-start justify-between gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-[16px] bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)] text-white shadow-[0_14px_26px_-10px_rgba(22,98,240,0.8)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <Icon size={24} strokeWidth={1.9} />
          </span>
          <span className="rounded-full bg-[#eaf1fe] px-2.5 py-[3px] text-[12px] font-bold text-[#1662f0]">
            {service.number}
          </span>
        </div>

        <p className="relative mt-6 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1662f0]">
          {service.category}
        </p>
        <h3 className="relative mt-1.5 text-[21px] font-bold leading-tight tracking-[-0.02em] text-[#0d1b3e]">
          {service.title}
        </h3>
        <p className="relative mt-3 text-[14.5px] leading-[1.7] text-[#5b6b8c]">{service.description}</p>

        <ul className="relative mt-5 grid gap-2.5 sm:grid-cols-2 md:grid-cols-1">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1d2a44]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eaf2ff] text-[#1662f0]">
                <Check size={12} strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="relative mt-5 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#0d1b3e]/[0.08] bg-[#f6f9ff] px-3 py-1 text-[12px] font-medium text-[#5b6b8c]"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="relative mt-auto pt-7">
          <span className="inline-flex h-[42px] items-center gap-2 rounded-full border-[1.5px] border-[#0b63f6] bg-white px-5 text-[14px] font-medium text-[#0b63f6] transition-colors duration-300 group-hover:bg-[#0b63f6] group-hover:text-white">
            Learn More
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
    </motion.li>
  );
}

function Services() {
  return (
    <main style={DISPLAY_FONT} className="min-h-screen w-full overflow-x-hidden bg-white text-[#0d1b3e]">
      <SEO
        title="Our Services - Web, Mobile, E-commerce, SEO & Software Development"
        description="Explore CodeCPS Technologies' services: web & app development, e-commerce, UI/UX design, digital marketing, SEO optimization and custom software solutions."
        keywords="web development, mobile app development, e-commerce development, UI UX design, digital marketing, SEO optimization, custom software development"
        path="/service"
        schema={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.codecpstechnologies.in/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Services",
              item: "https://www.codecpstechnologies.in/service",
            },
          ],
        }}
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <PageHero
        crumb="Services"
        label="Our Services"
        labelIcon={LayoutGrid}
        note={["Plan It", "Build It", "Grow It"]}
        title={
          <>
            Digital solutions
            <br className="hidden sm:block" /> built around your <Accent large>business.</Accent>
          </>
        }
        intro="From websites and mobile applications to e-commerce, marketing, SEO, and custom software, we provide the digital services businesses need to grow online."
        actions={
          <>
            <PrimaryButton to="/contact">Start a Project</PrimaryButton>
            <SecondaryButton href="#all-services">Explore Services</SecondaryButton>
          </>
        }
      >
        {/* quick links to every service — a swipeable row on phones */}
        <motion.ul
          {...tiltGroup(0.05, 0.3)}
          className="
            -mx-5
            mt-12
            flex
            gap-2.5
            overflow-x-auto
            px-5
            pb-3
            [scrollbar-width:none]
            sm:mx-auto
            sm:max-w-[980px]
            sm:flex-wrap
            sm:justify-center
            sm:gap-3
            sm:overflow-visible
            sm:px-0
            sm:pb-0
            lg:mt-14
          "
        >
          {services.map((service) => {
            const Icon = SERVICE_ICONS[service.type] ?? Code2;

            return (
              <motion.li key={service.id} variants={tiltVariants} className="shrink-0">
                <Link
                  to={service.link}
                  className="
                    inline-flex
                    items-center
                    gap-2.5
                    whitespace-nowrap
                    rounded-full
                    border
                    border-[#0d1b3e]/[0.07]
                    bg-white
                    py-2
                    pl-2
                    pr-4
                    text-[13.5px]
                    font-medium
                    text-[#1d2a44]
                    shadow-[0_12px_26px_-18px_rgba(15,60,150,0.55)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:border-[#1662f0]/30
                    hover:text-[#1662f0]
                    sm:text-[14px]
                  "
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#eaf2ff] text-[#1662f0]">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  {service.title}
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      </PageHero>

      {/* =====================================================
          WHAT WE DO
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <DotGrid cols={4} rows={3} gap={20} className="right-5 top-6" />

        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
          <motion.div {...revealProps()}>
            <SectionLabel icon={Sparkles} align="left">What We Do</SectionLabel>
            <SectionHeading align="left" lead="Technology that moves your business" accent="forward." />

            <p className="mt-6 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              We combine thoughtful design, modern technology, marketing, and
              performance optimization to create digital solutions that are
              simple to use, effective, and built around your business goals.
            </p>

            <div className="mt-8">
              <PrimaryButton to="/contact">Start a Project</PrimaryButton>
            </div>
          </motion.div>

          <motion.div {...cardEntrance}>
            <BlueBand className="p-7 sm:p-9">
              <RingIcon icon={Rocket} />
              <h3 className="mt-6 text-[24px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px]">
                From idea to digital growth.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                Whether you&apos;re launching a new business, building a digital
                product, or improving your existing online presence, our services
                cover the essential parts of your digital journey.
              </p>

              <ul className="mt-7 grid grid-cols-2 gap-3">
                {pillars.map(({ icon: Icon, title }) => (
                  <li
                    key={title}
                    className="flex items-center gap-3 rounded-[16px] border border-white/15 bg-white/10 p-3 sm:p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#1662f0]">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span className="text-[13.5px] font-semibold leading-snug sm:text-[14.5px]">{title}</span>
                  </li>
                ))}
              </ul>
            </BlueBand>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          ALL SERVICES
      ===================================================== */}

      <section
        id="all-services"
        className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_100%)] py-16 sm:py-20 lg:py-24"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[240px] w-[240px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-[220px] w-[220px] rounded-full bg-[#e6effd]" />
        <DotGrid cols={4} rows={4} gap={20} className="left-6 top-24 md:hidden xl:block" />

        <div className={CONTAINER}>
          <SectionHeader label="Service Collection" icon={LayoutGrid} lead="Explore our" accent="services.">
            Focused digital services designed to help your business build,
            grow, optimize, and scale online.
          </SectionHeader>

          <motion.ul {...tiltGroup(0.08)} className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}

            {/* closing card: fills the last row */}
            <motion.li variants={tiltVariants} className="lg:col-span-2">
              <BlueBand className="flex h-full flex-col justify-center p-7 sm:p-9">
                <RingIcon icon={MessageCircle} />
                <h3 className="mt-6 max-w-[460px] text-[24px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px]">
                  Not sure which service you need?
                </h3>
                <p className="mt-3 max-w-[480px] text-[15px] leading-[1.7] text-white/80">
                  Tell us about your idea and we&apos;ll suggest the right mix of
                  design, development and marketing for your business.
                </p>
                <div className="mt-7">
                  <PrimaryButton to="/contact" light>Talk to Us</PrimaryButton>
                </div>
              </BlueBand>
            </motion.li>
          </motion.ul>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/3 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_closest-side,rgba(61,134,255,0.12),transparent)]"
        />
        <DotGrid cols={4} rows={4} gap={20} accent className="bottom-14 right-6" />

        <div className={CONTAINER}>
          <SectionHeader label="Why Choose Us" icon={ShieldCheck} lead="Built with quality," accent="clarity and purpose.">
            We focus on creating digital solutions that look professional,
            perform reliably, and support real business goals.
          </SectionHeader>

          <ValueGrid items={benefits} />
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
          <SectionHeader label="Our Approach" icon={Settings} spin lead="A simple process." accent="Better results.">
            We keep the process clear, collaborative, and focused on delivering
            digital solutions that create measurable value for your business.
          </SectionHeader>

          <ProcessSteps steps={approach} />
        </div>
      </section>

      {/* =====================================================
          CALL TO ACTION
      ===================================================== */}

      <CtaBand
        label="Let's Work Together"
        title="Have a project in mind?"
        text="Tell us what you're building and let's create a professional digital solution that works for your business."
      >
        <PrimaryButton to="/contact" light>Start a Project</PrimaryButton>
        <SecondaryButton to="/about" light>About Us</SecondaryButton>
      </CtaBand>
    </main>
  );
}

export default Services;
