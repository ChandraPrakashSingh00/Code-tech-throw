import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Boxes,
  Check,
  Cloud,
  Code2,
  Layers3,
  ShieldCheck,
  Smartphone,
  Sparkles,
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
  SecondaryButton,
  SectionHeader,
  SectionHeading,
  SectionLabel,
  StepIcon,
  cardEntrance,
  tiltGroup,
  tiltVariants,
} from "../../components/page-kit/PageKit";

/* ============================================================
   PRODUCTS PAGE
   Same look as the home page sections (see PageKit).

   Hero → Built with purpose → Product collection → Call to
   action. Every product is still "Coming Soon", so cards ask
   for early access (contact page) instead of linking to a
   product page.
============================================================ */

const PRODUCT_ICONS = {
  software: Code2,
  mobile: Smartphone,
  analytics: BarChart3,
  security: ShieldCheck,
  cloud: Cloud,
  platform: Layers3,
};

const products = [
  {
    id: "business-suite",
    title: "Business Suite",
    category: "Business",
    type: "software",
    description:
      "A modern business management platform designed to simplify operations, workflows and everyday business processes.",
    features: [
      "Business Management",
      "Workflow Automation",
      "Team Management",
      "Reports & Analytics",
    ],
    status: "Coming Soon",
  },
  {
    id: "smart-connect",
    title: "Smart Connect",
    category: "Platform",
    type: "platform",
    description:
      "A powerful digital platform that helps businesses connect their teams, customers and essential tools in one place.",
    features: [
      "Unified Platform",
      "Real-time Updates",
      "Team Collaboration",
      "Smart Integrations",
    ],
    status: "Coming Soon",
  },
  {
    id: "insight-analytics",
    title: "Insight Analytics",
    category: "Analytics",
    type: "analytics",
    description:
      "Turn your business data into meaningful insights with dashboards, reports and intelligent analytics.",
    features: [
      "Live Dashboards",
      "Business Reports",
      "Data Visualization",
      "Performance Tracking",
    ],
    status: "Coming Soon",
  },
  {
    id: "secure-workspace",
    title: "Secure Workspace",
    category: "Security",
    type: "security",
    description:
      "A secure workspace built to help teams manage important information, resources and digital workflows.",
    features: [
      "Secure Access",
      "User Management",
      "Data Protection",
      "Activity Monitoring",
    ],
    status: "Coming Soon",
  },
  {
    id: "cloud-flow",
    title: "Cloud Flow",
    category: "Cloud",
    type: "cloud",
    description:
      "Cloud-ready infrastructure and workflow solutions designed for reliable and scalable digital operations.",
    features: [
      "Cloud Infrastructure",
      "Scalable Architecture",
      "Automation",
      "Monitoring",
    ],
    status: "Coming Soon",
  },
  {
    id: "mobile-hub",
    title: "Mobile Hub",
    category: "Mobile",
    type: "mobile",
    description:
      "A flexible mobile-first solution that brings essential business functionality directly to your users.",
    features: [
      "Mobile First",
      "Cross Platform",
      "Push Notifications",
      "Secure Authentication",
    ],
    status: "Coming Soon",
  },
];

const principles = [
  {
    icon: Code2,
    title: "Modern Technology",
    text: "Built with modern frameworks and scalable architecture.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    text: "Security and reliability remain at the core of every product.",
  },
  {
    icon: Layers3,
    title: "Built to Scale",
    text: "Flexible products designed to grow with your business.",
  },
];

/* ============================================================
   PRODUCT CARD
============================================================ */

function ProductCard({ product }) {
  const Icon = PRODUCT_ICONS[product.type] ?? Code2;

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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-amber-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
            </span>
            {product.status}
          </span>
        </div>

        <p className="relative mt-6 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1662f0]">
          {product.category}
        </p>
        <h3 className="relative mt-1.5 text-[21px] font-bold leading-tight tracking-[-0.02em] text-[#0d1b3e]">
          {product.title}
        </h3>
        <p className="relative mt-3 text-[14.5px] leading-[1.7] text-[#5b6b8c]">{product.description}</p>

        <ul className="relative mt-5 grid gap-2.5 sm:grid-cols-2 md:grid-cols-1">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1d2a44]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eaf2ff] text-[#1662f0]">
                <Check size={12} strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="relative mt-auto pt-7">
          <Link
            to="/contact"
            aria-label={`Get early access to ${product.title}`}
            className="inline-flex h-[42px] items-center gap-2 rounded-full border-[1.5px] border-[#0b63f6] bg-white px-5 text-[14px] font-medium text-[#0b63f6] transition-colors duration-300 hover:bg-[#0b63f6] hover:text-white group-hover:bg-[#0b63f6] group-hover:text-white"
          >
            <BellRing size={15} />
            Get Early Access
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </motion.li>
  );
}

function Products() {
  return (
    <main style={DISPLAY_FONT} className="min-h-screen w-full overflow-x-hidden bg-white text-[#0d1b3e]">
      <SEO
        title="Our Products - Ready-to-Use Software Solutions"
        description="Discover CodeCPS Technologies' products - powerful, ready-to-use software solutions built to help businesses automate operations, manage growth and scale efficiently."
        keywords="software products, SaaS products, business automation software, CodeCPS products"
        path="/product"
        schema={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.codecpstechnologies.in/" },
            { "@type": "ListItem", position: 2, name: "Products", item: "https://www.codecpstechnologies.in/product" },
          ],
        }}
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <PageHero
        crumb="Products"
        label="Our Products"
        labelIcon={Boxes}
        note={["Think It", "Build It", "Ship It"]}
        title={
          <>
            Digital products
            <br /> built for the <Accent large>future.</Accent>
          </>
        }
        intro="Explore our growing collection of digital products designed to help businesses work smarter, move faster and create better experiences."
        actions={
          <>
            <PrimaryButton href="#products">Explore Products</PrimaryButton>
            <SecondaryButton to="/contact">Build With Us</SecondaryButton>
          </>
        }
      />

      {/* =====================================================
          BUILT WITH PURPOSE
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <DotGrid cols={4} rows={3} gap={20} className="right-5 top-6" />

        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
          <motion.div {...revealProps()}>
            <SectionLabel icon={Sparkles} align="left">Built With Purpose</SectionLabel>
            <SectionHeading align="left" lead="Technology that solves" accent="real problems." />

            <p className="mt-6 text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16.5px]">
              Our products are created around real business needs. We focus on
              simple interfaces, reliable technology and solutions that make
              everyday work easier.
            </p>

            <ul className="mt-8 space-y-4">
              {principles.map((item) => (
                <li key={item.title} className="flex items-center gap-4">
                  <StepIcon icon={item.icon} compact />
                  <span className="min-w-0">
                    <span className="block text-[16px] font-bold text-[#0d1b3e]">{item.title}</span>
                    <span className="mt-0.5 block text-[14px] leading-snug text-[#5b6b8c]">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...cardEntrance}>
            <BlueBand className="p-7 sm:p-9">
              <SectionLabel light align="left">What We&apos;re Building</SectionLabel>
              <h3 className="mt-5 text-[24px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px]">
                Designed for modern businesses.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                From automation and analytics to cloud platforms and mobile
                experiences, we&apos;re building products that are practical,
                scalable and easy to use.
              </p>

              <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {products.map((product) => {
                  const Icon = PRODUCT_ICONS[product.type] ?? Code2;

                  return (
                    <li
                      key={product.id}
                      className="flex flex-col items-start gap-3 rounded-[16px] border border-white/15 bg-white/10 p-4"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#1662f0]">
                        <Icon size={18} strokeWidth={2} />
                      </span>
                      <span>
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">
                          {product.category}
                        </span>
                        <span className="mt-0.5 block text-[14px] font-semibold leading-snug">{product.title}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </BlueBand>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          PRODUCT COLLECTION
      ===================================================== */}

      <section
        id="products"
        className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_100%)] py-16 sm:py-20 lg:py-24"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[240px] w-[240px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-[220px] w-[220px] rounded-full bg-[#e6effd]" />
        <DotGrid cols={4} rows={4} gap={20} className="left-6 top-24 md:hidden xl:block" />

        <div className={CONTAINER}>
          <SectionHeader label="Product Collection" icon={Boxes} lead="Explore our" accent="products.">
            Our product ecosystem is continuously growing. Get early access to
            the products we&apos;re building next.
          </SectionHeader>

          <motion.ul {...tiltGroup(0.08)} className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.ul>
        </div>
      </section>

      {/* =====================================================
          CALL TO ACTION
      ===================================================== */}

      <CtaBand
        label="Build With Us"
        title="Have a product idea?"
        text="Let's turn your idea into a powerful digital product built for real users and real business needs."
      >
        <PrimaryButton to="/contact" light>Build With Us</PrimaryButton>
        <SecondaryButton to="/service" light>Explore Services</SecondaryButton>
      </CtaBand>
    </main>
  );
}

export default Products;
