import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock3,
  Globe,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import SEO, { SITE_URL } from "../../components/SEO/SEO";
import { COMPANY } from "../../data/companyInfo";
import DotGrid from "../../components/motion/DotGrid";
import {
  Accent,
  BlueBand,
  CONTAINER,
  CtaBand,
  DISPLAY_FONT,
  FormField,
  INPUT_CLASS,
  PageHero,
  PrimaryButton,
  SecondaryButton,
  SelectChevron,
  SectionHeading,
  SectionLabel,
  cardEntrance,
} from "../../components/page-kit/PageKit";

/* ============================================================
   CONTACT PAGE
   Same look as the home page sections (see PageKit).

   Hero → contact details (blue panel) beside the enquiry
   form → call to action.
============================================================ */

function InstagramIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.5 8.5H3.2V21h3.3V8.5ZM4.85 3C3.8 3 3 3.8 3 4.85S3.8 6.7 4.85 6.7 6.7 5.9 6.7 4.85 5.9 3 4.85 3ZM21 13.85C21 10.1 18.98 8.1 16.28 8.1c-2.18 0-3.15 1.2-3.69 2.04V8.5H9.3V21h3.29v-6.18c0-1.63.31-3.21 2.33-3.21 1.99 0 2.02 1.87 2.02 3.31V21H21v-7.15Z" />
    </svg>
  );
}

const SOCIAL_ICONS = { instagram: InstagramIcon, linkedin: LinkedinIcon };

// only confirmed profiles (empty links in companyInfo are skipped)
const socials = Object.entries(COMPANY.social)
  .filter(([, url]) => url)
  .map(([key, url]) => ({
    url,
    label: key.charAt(0).toUpperCase() + key.slice(1),
    icon: SOCIAL_ICONS[key] ?? Globe,
  }));

const telLink = `tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`;
const mailLink = `mailto:${COMPANY.email}`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.addressDisplay)}`;

const contactDetails = [
  { icon: Mail, label: "Email Us", value: COMPANY.email, href: mailLink },
  { icon: Phone, label: "Call Us", value: COMPANY.phoneDisplay, href: telLink },
  { icon: MapPin, label: "Location", value: COMPANY.addressDisplay, href: mapLink, external: true },
  { icon: Clock3, label: "Working Hours", value: "Mon – Sat · 10:00 AM – 7:00 PM" },
];

const serviceOptions = [
  { value: "web-development", label: "Web Development" },
  { value: "mobile-development", label: "Mobile App Development" },
  { value: "ui-ux", label: "UI/UX Design" },
  { value: "ai-ml", label: "AI & ML Solutions" },
  { value: "cloud-devops", label: "Cloud & DevOps" },
  { value: "digital-solutions", label: "Digital Solutions" },
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <main style={DISPLAY_FONT} className="min-h-screen w-full overflow-x-hidden bg-white text-[#0d1b3e]">
      <SEO
        title="Contact Us - Get in Touch"
        description="Get in touch with CodeCPS Technologies for custom software, web, mobile and AI development. Free consultation for your next project."
        keywords="contact CodeCPS Technologies, software development company contact, get a quote, free consultation, software company Greater Noida, software company Uttar Pradesh"
        path="/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/#localbusiness`,
          name: COMPANY.legalName,
          image: `${SITE_URL}/logo.png`,
          url: `${SITE_URL}/`,
          telephone: COMPANY.phone,
          email: COMPANY.email,
          priceRange: "$$",
          foundingDate: COMPANY.foundingDate,
          address: {
            "@type": "PostalAddress",
            streetAddress: COMPANY.address.streetAddress,
            addressLocality: COMPANY.address.addressLocality,
            addressRegion: COMPANY.address.addressRegion,
            postalCode: COMPANY.address.postalCode,
            addressCountry: COMPANY.address.addressCountry,
          },
        }}
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <PageHero
        crumb="Contact Us"
        label="Get in Touch"
        labelIcon={MessageCircle}
        note={["Say Hello", "Share Ideas", "Build Together"]}
        title={
          <>
            Let&apos;s build something
            <br /> <Accent large>amazing together.</Accent>
          </>
        }
        intro="Have a project in mind, a business idea, or simply want to explore what's possible? We'd love to hear from you."
        actions={
          <>
            <PrimaryButton href="#contact-form">Send a Message</PrimaryButton>
            <SecondaryButton href={telLink}>Call Us</SecondaryButton>
          </>
        }
      />

      {/* =====================================================
          CONTACT DETAILS + FORM
      ===================================================== */}

      <section
        id="contact-form"
        className="relative scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/3 h-[260px] w-[260px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />
        <DotGrid cols={4} rows={4} gap={20} className="bottom-10 left-6" />

        <div className={`${CONTAINER} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10`}>
          {/* contact details */}
          <motion.div {...cardEntrance}>
            <BlueBand className="h-full p-7 sm:p-9">
              <SectionLabel light align="left">Contact Information</SectionLabel>
              <h2 className="mt-5 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[36px]">
                We&apos;d love to hear from you.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-white/80">
                Whether you&apos;re starting something new or looking to improve
                an existing product, our team is ready to help you turn your
                ideas into meaningful digital experiences.
              </p>

              <ul className="mt-8 space-y-3">
                {contactDetails.map(({ icon: Icon, label, value, href, external }) => {
                  const body = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#1662f0] shadow-[0_8px_18px_-8px_rgba(4,30,90,0.6)]">
                        <Icon size={19} strokeWidth={2} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-white/65">{label}</span>
                        <span className="mt-0.5 block text-[15px] font-semibold leading-snug [overflow-wrap:anywhere]">{value}</span>
                      </span>
                    </>
                  );
                  const row = "flex items-center gap-4 rounded-[16px] border border-white/15 bg-white/10 p-3.5 sm:p-4";

                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className={`${row} transition-colors duration-300 hover:bg-white/20`}
                        >
                          {body}
                        </a>
                      ) : (
                        <div className={row}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {socials.length > 0 && (
                <div className="mt-8 flex items-center gap-4">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/70">Follow Us</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-white/25" />
                  <div className="flex gap-2.5">
                    {socials.map(({ url, label, icon: Icon }) => (
                      <a
                        key={label}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#1662f0]"
                      >
                        <Icon size={17} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </BlueBand>
          </motion.div>

          {/* enquiry form */}
          <motion.div
            {...cardEntrance}
            className="
              rounded-[26px]
              border
              border-[#0d1b3e]/[0.06]
              bg-white
              p-6
              shadow-[0_30px_70px_-34px_rgba(15,23,42,0.35)]
              sm:p-9
              lg:p-10
            "
          >
            <SectionLabel icon={Send} align="left">Start a Conversation</SectionLabel>
            <SectionHeading align="left" lead="Tell us about your" accent="project." />
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5b6b8c]">
              Fill out the form below and our team will get back to you as soon
              as possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <FormField id="name" label="Full Name" icon={UserRound}>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required className={`h-[52px] ${INPUT_CLASS}`} />
              </FormField>

              <FormField id="email" label="Email Address" icon={Mail}>
                <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required className={`h-[52px] ${INPUT_CLASS}`} />
              </FormField>

              <FormField id="phone" label="Phone Number" icon={Phone} optional>
                <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000" className={`h-[52px] ${INPUT_CLASS}`} />
              </FormField>

              <FormField id="service" label="Service" icon={LayoutGrid}>
                <select id="service" name="service" required defaultValue="" className={`h-[52px] cursor-pointer appearance-none !pr-10 ${INPUT_CLASS}`}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <SelectChevron />
              </FormField>

              <FormField id="subject" label="Subject" icon={MessageCircle} className="sm:col-span-2">
                <input id="subject" name="subject" type="text" placeholder="How can we help you?" required className={`h-[52px] ${INPUT_CLASS}`} />
              </FormField>

              <FormField id="message" label="Message" icon={MessageSquareText} className="sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us a little about your project..."
                  required
                  className={`min-h-[150px] resize-y py-3.5 ${INPUT_CLASS}`}
                />
              </FormField>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className={`
                    cx-shine
                    group
                    inline-flex
                    h-[54px]
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-full
                    text-[16px]
                    font-medium
                    text-white
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    active:translate-y-0
                    ${submitted
                      ? "bg-emerald-500 shadow-[0_16px_34px_-14px_rgba(16,185,129,0.8)]"
                      : "bg-[#0b63f6] shadow-[0_16px_34px_-14px_rgba(11,99,246,0.85)] hover:bg-[#0954d4]"}
                  `}
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 size={18} />
                      Message Sent Successfully
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-[12.5px] leading-5 text-[#7a88a6]">
                  We respect your privacy. Your information will only be used to
                  respond to your enquiry.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CALL TO ACTION
      ===================================================== */}

      <CtaBand
        label="Let's Talk"
        title="Have an idea you'd like to discuss?"
        text="Let's talk about your goals and find the right digital solution for your business."
      >
        <PrimaryButton href={mailLink} light>Start a Conversation</PrimaryButton>
        <SecondaryButton to="/service" light>Explore Services</SecondaryButton>
      </CtaBand>
    </main>
  );
}

export default Contact;
