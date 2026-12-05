import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Code2,
  FileText,
  GraduationCap,
  Laptop,
  Loader2,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SEO from "../../SEO/SEO";
import { applyInternship } from "../../../services/api";
import { revealProps } from "../../motion/Reveal";
import DotGrid from "../../motion/DotGrid";
import {
  Accent,
  BlueBand,
  CONTAINER,
  DISPLAY_FONT,
  FormField,
  INPUT_CLASS,
  PageHero,
  SectionHeading,
  SectionLabel,
  SelectChevron,
  cardEntrance,
} from "../../page-kit/PageKit";

/* ============================================================
   INTERNSHIP POSITIONS
============================================================ */

const INTERNSHIP_POSITIONS = [
  {
    id: 1,
    title: "Full Stack Developer Intern",
    department: "Engineering",
    domain: "Full Stack Web Development",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    location: "India · Remote",
    type: "Internship",
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Git",
    ],
  },
  {
    id: 2,
    title: "Frontend Developer Intern",
    department: "Engineering",
    domain: "Frontend Development",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    location: "India · Remote",
    type: "Internship",
    skills: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Git",
    ],
  },
  {
    id: 3,
    title: "Backend Developer Intern",
    department: "Engineering",
    domain: "Backend Development",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    location: "India · Remote",
    type: "Internship",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JavaScript",
      "Git",
    ],
  },
  {
    id: 4,
    title: "React.js Developer Intern",
    department: "Engineering",
    domain: "React.js Development",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    location: "India · Remote",
    type: "Internship",
    skills: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "REST APIs",
      "GitHub",
    ],
  },
  {
    id: 5,
    title: "AI / ML Intern",
    department: "AI & Technology",
    domain: "AI / Machine Learning",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    location: "India · Remote",
    type: "Internship",
    skills: [
      "AI",
      "Machine Learning",
      "Python",
      "APIs",
      "Data Processing",
      "Git",
    ],
  },
  {
    id: 6,
    title: "UI/UX Design Intern",
    department: "Design",
    domain: "UI/UX Design",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    location: "India · Remote",
    type: "Internship",
    skills: [
      "Figma",
      "UI Design",
      "UX Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },
  {
    id: 7,
    title: "Digital Marketing Intern",
    department: "Marketing",
    domain: "Digital Marketing",
    duration: "3–6 Months",
    experience: "Students / Freshers",
    location: "India · Remote",
    type: "Internship",
    skills: [
      "SEO",
      "Social Media",
      "Content",
      "Digital Marketing",
      "Analytics",
      "Canva",
    ],
  },
];

/* ============================================================
   COMMON DOMAINS
============================================================ */

const DOMAINS = [
  "Full Stack Web Development",
  "Frontend Development",
  "Backend Development",
  "React.js Development",
  "AI / Machine Learning",
  "UI/UX Design",
  "Digital Marketing",
];

/* ============================================================
   COMPONENT
============================================================ */

function InternshipForm() {
  const location = useLocation();

  const passedPosition = location.state?.position;

  /* ============================================================
     FIND FULL POSITION DATA
  ============================================================ */

  const initialPosition = useMemo(() => {
    if (!passedPosition) return null;

    return (
      INTERNSHIP_POSITIONS.find(
        (position) => position.id === passedPosition.id
      ) || passedPosition
    );
  }, [passedPosition]);

  /* ============================================================
     FORM STATE
  ============================================================ */

  const [selectedPositionId, setSelectedPositionId] = useState(
    initialPosition?.id || ""
  );

  const selectedPosition = useMemo(() => {
    return (
      INTERNSHIP_POSITIONS.find(
        (position) => position.id === Number(selectedPositionId)
      ) || initialPosition
    );
  }, [selectedPositionId, initialPosition]);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    position: initialPosition?.title || "",
    domain: initialPosition?.domain || "",
    duration: initialPosition?.duration || "3–6 Months",
    resumeLink: "",
    linkedin: "",
    github: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  /* ============================================================
     HANDLE INPUT
  ============================================================ */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ============================================================
     HANDLE POSITION CHANGE
  ============================================================ */

  const handlePositionChange = (e) => {
    const id = Number(e.target.value);

    setSelectedPositionId(id);

    const position = INTERNSHIP_POSITIONS.find(
      (item) => item.id === id
    );

    if (!position) return;

    setForm((prev) => ({
      ...prev,
      position: position.title,
      domain: position.domain,
      duration: position.duration,
    }));
  };

  /* ============================================================
     HANDLE SUBMIT
  ============================================================ */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!form.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!form.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!form.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (!form.position) {
      setError("Please select an internship position.");
      return;
    }

    if (!form.resumeLink.trim()) {
      setError("Please provide your resume link.");
      return;
    }

    setLoading(true);

    try {
      await applyInternship(form);

      setSubmitted(true);
    } catch (err) {
      setError(
        err?.message || "Failed to submit application. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     SUCCESS SCREEN
  ============================================================ */

  if (submitted) {
    return (
      <>
        <SEO
          title="Application Submitted - CodeCPS Technologies"
          description="Your internship application has been successfully submitted to CodeCPS Technologies."
          path="/internshipform"
        />

        <main
          style={DISPLAY_FONT}
          className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_100%)] px-5 py-20 text-[#0d1b3e] sm:px-8 lg:px-10"
        >
          <span aria-hidden="true" className="pointer-events-none absolute -left-16 -top-24 h-[230px] w-[230px] rounded-full bg-[#e6effd]" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-28 h-[180px] w-[180px] rounded-full bg-[linear-gradient(150deg,#1557e0,#4b93ff)]"
            style={{ animation: "cx-morph 16s ease-in-out infinite" }}
          />
          <DotGrid cols={6} rows={3} gap={20} accent className="right-8 top-10" />

          <div className="relative mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center">
            <motion.div
              {...revealProps()}
              className="w-full rounded-[28px] border border-[#0d1b3e]/[0.06] bg-white p-8 text-center shadow-[0_30px_70px_-34px_rgba(15,23,42,0.35)] sm:p-12"
            >
              <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#f5f9ff,#e0eafc)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.9)]">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(145deg,#3d86ff,#0b4fd6)] text-white shadow-[0_14px_28px_-10px_rgba(22,98,240,0.8)]">
                  <CheckCircle2 size={32} />
                </span>
              </span>

              <div className="mt-7">
                <SectionLabel icon={Sparkles}>Application Received</SectionLabel>
              </div>

              <h1 className="mt-5 text-[34px] font-bold leading-tight tracking-[-0.03em] sm:text-[44px]">
                Application <Accent>Submitted!</Accent>
              </h1>

              <p className="mx-auto mt-5 max-w-[480px] text-[15px] leading-[1.75] text-[#5b6b8c] sm:text-[16px]">
                Thank you for applying to CodeCPS Technologies. Our team will
                review your application and contact you through the email or
                phone number provided.
              </p>

              {form.position && (
                <div className="mx-auto mt-7 max-w-[420px] rounded-[18px] border border-[#1662f0]/15 bg-[#f5f9ff] p-5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1662f0]">
                    Applied Position
                  </p>
                  <p className="mt-1.5 text-[18px] font-bold text-[#0d1b3e]">{form.position}</p>
                  <p className="mt-1 text-[13.5px] text-[#5b6b8c]">
                    {form.domain} · {form.duration}
                  </p>
                </div>
              )}

              <Link
                to="/internship"
                className="
                  cx-shine
                  mt-8
                  inline-flex
                  h-[50px]
                  items-center
                  justify-center
                  gap-2.5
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
                <ArrowLeft size={17} />
                Back to Internships
              </Link>
            </motion.div>
          </div>
        </main>
      </>
    );
  }

  /* ============================================================
     MAIN FORM
  ============================================================ */

  const positionDetails = selectedPosition
    ? [
        { icon: Code2, label: "Domain", value: selectedPosition.domain },
        { icon: Clock3, label: "Duration", value: selectedPosition.duration },
        { icon: Laptop, label: "Work Mode", value: selectedPosition.location },
        { icon: GraduationCap, label: "Eligibility", value: selectedPosition.experience },
      ].filter((detail) => detail.value)
    : [];

  return (
    <>
      <SEO
        title={
          selectedPosition
            ? `Apply for ${selectedPosition.title} - CodeCPS Technologies`
            : "Apply for Internship - CodeCPS Technologies"
        }
        description="Apply for an internship at CodeCPS Technologies and gain practical experience through real-world projects, mentorship and modern technology."
        keywords="CodeCPS internship application, internship form, software internship, developer internship"
        path="/internshipform"
      />

      <main style={DISPLAY_FONT} className="min-h-screen w-full overflow-x-hidden bg-white text-[#0d1b3e]">
        {/* =====================================================
            HERO
        ===================================================== */}

        <PageHero
          crumb="Apply"
          parent={{ to: "/internship", label: "Internship" }}
          label="Internship Application"
          labelIcon={GraduationCap}
          title={
            <>
              Start your journey
              <br /> with <Accent large>CodeCPS.</Accent>
            </>
          }
          intro="Tell us about yourself and choose the internship opportunity that matches your skills and interests."
        />

        {/* =====================================================
            POSITION SUMMARY + FORM
        ===================================================== */}

        <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
          <span aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/3 h-[260px] w-[260px] rounded-full bg-[linear-gradient(200deg,#d3e3fc,#eef4ff)]" />
          <DotGrid cols={4} rows={4} gap={20} className="bottom-10 left-6" />

          <div className={`${CONTAINER} grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10`}>
            {/* position summary */}
            <aside className="lg:sticky lg:top-28">
              <motion.div {...cardEntrance}>
                <BlueBand className="p-7 sm:p-8">
                  {selectedPosition ? (
                    <>
                      <SectionLabel light align="left">Applying For</SectionLabel>

                      <div className="mt-5 flex items-start gap-4">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-white text-[#1662f0] shadow-[0_8px_18px_-8px_rgba(4,30,90,0.6)]">
                          <BriefcaseBusiness size={22} />
                        </span>
                        <div className="min-w-0">
                          <h2 className="text-[22px] font-bold leading-tight tracking-[-0.02em] sm:text-[24px]">
                            {selectedPosition.title}
                          </h2>
                          <p className="mt-1 text-[13.5px] text-white/70">{selectedPosition.department}</p>
                        </div>
                      </div>

                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                        {positionDetails.map(({ icon: Icon, label, value }) => (
                          <li key={label} className="flex items-center gap-3 rounded-[14px] border border-white/15 bg-white/10 p-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#1662f0]">
                              <Icon size={16} strokeWidth={2} />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">{label}</span>
                              <span className="block text-[14px] font-semibold">{value}</span>
                            </span>
                          </li>
                        ))}
                      </ul>

                      {selectedPosition.skills?.length > 0 && (
                        <>
                          <p className="mt-6 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
                            Key Technologies
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-2">
                            {selectedPosition.skills.map((skill) => (
                              <li key={skill} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[12.5px] font-medium">
                                {skill}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <SectionLabel light align="left">Get Started</SectionLabel>
                      <h2 className="mt-5 text-[24px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px]">
                        Choose your opportunity
                      </h2>
                      <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                        Select an internship position from the form to continue
                        with your application.
                      </p>

                      <p className="mt-6 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
                        Learn. Build. Grow.
                      </p>
                      <ul className="mt-2.5 space-y-2.5">
                        {[
                          { icon: BriefcaseBusiness, title: "Real Projects" },
                          { icon: Users, title: "Mentorship" },
                          { icon: Award, title: "Certificate" },
                        ].map(({ icon: Icon, title }) => (
                          <li key={title} className="flex items-center gap-3 rounded-[14px] border border-white/15 bg-white/10 p-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#1662f0]">
                              <Icon size={16} strokeWidth={2} />
                            </span>
                            <span className="text-[14.5px] font-semibold">{title}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <p className="mt-6 flex gap-3 rounded-[14px] bg-white/10 p-3.5 text-[13px] leading-5 text-white/80">
                    <ShieldCheck size={18} className="mt-0.5 shrink-0" />
                    Your information will only be used for internship
                    application and recruitment communication.
                  </p>
                </BlueBand>
              </motion.div>
            </aside>

            {/* application form */}
            <motion.div
              {...revealProps(0.1, 0.1)}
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
              <SectionLabel icon={Users} align="left">Candidate Details</SectionLabel>
              <SectionHeading align="left" lead="Tell us about" accent="yourself." />
              <p className="mt-5 text-[15px] leading-[1.7] text-[#5b6b8c]">
                Please provide accurate information so our team can review your
                application.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                <FormField
                  id="position"
                  label="Internship Position"
                  icon={BriefcaseBusiness}
                  hint="Your selected position from the internship page is automatically filled here."
                  className="sm:col-span-2"
                >
                  <select
                    id="position"
                    value={selectedPositionId}
                    onChange={handlePositionChange}
                    className={`h-[52px] cursor-pointer appearance-none !pr-10 ${INPUT_CLASS}`}
                  >
                    <option value="">Select an internship position</option>
                    {INTERNSHIP_POSITIONS.map((position) => (
                      <option key={position.id} value={position.id}>
                        {position.title}
                      </option>
                    ))}
                  </select>
                  <SelectChevron />
                </FormField>

                <FormField id="fullName" label="Full Name" icon={UserRound} required>
                  <input
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`h-[52px] ${INPUT_CLASS}`}
                  />
                </FormField>

                <FormField id="email" label="Email Address" icon={Mail} required>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`h-[52px] ${INPUT_CLASS}`}
                  />
                </FormField>

                <FormField id="phone" label="Phone Number" icon={Phone} required>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`h-[52px] ${INPUT_CLASS}`}
                  />
                </FormField>

                <FormField id="college" label="College / University" icon={GraduationCap}>
                  <input
                    id="college"
                    name="college"
                    value={form.college}
                    onChange={handleChange}
                    placeholder="Your college / university"
                    className={`h-[52px] ${INPUT_CLASS}`}
                  />
                </FormField>

                <FormField id="domain" label="Internship Domain" icon={Code2}>
                  <select
                    id="domain"
                    name="domain"
                    value={form.domain}
                    onChange={handleChange}
                    className={`h-[52px] cursor-pointer appearance-none !pr-10 ${INPUT_CLASS}`}
                  >
                    <option value="">Select domain</option>
                    {DOMAINS.map((domain) => (
                      <option key={domain} value={domain}>
                        {domain}
                      </option>
                    ))}
                  </select>
                  <SelectChevron />
                </FormField>

                <FormField id="duration" label="Internship Duration" icon={Clock3}>
                  <select
                    id="duration"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    className={`h-[52px] cursor-pointer appearance-none !pr-10 ${INPUT_CLASS}`}
                  >
                    <option value="3–6 Months">3–6 Months</option>
                    <option value="3 Months">3 Months</option>
                    <option value="6 Months">6 Months</option>
                  </select>
                  <SelectChevron />
                </FormField>

                <FormField
                  id="resumeLink"
                  label="Resume Link"
                  icon={FileText}
                  required
                  hint="Make sure your resume link is publicly accessible or available to anyone with the link."
                  className="sm:col-span-2"
                >
                  <input
                    id="resumeLink"
                    type="url"
                    name="resumeLink"
                    value={form.resumeLink}
                    onChange={handleChange}
                    placeholder="Google Drive / OneDrive / Resume URL"
                    className={`h-[52px] ${INPUT_CLASS}`}
                  />
                </FormField>

                <FormField id="linkedin" label="LinkedIn Profile" icon={FaLinkedin}>
                  <input
                    id="linkedin"
                    type="url"
                    name="linkedin"
                    value={form.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/..."
                    className={`h-[52px] ${INPUT_CLASS}`}
                  />
                </FormField>

                <FormField id="github" label="GitHub Profile" icon={FaGithub}>
                  <input
                    id="github"
                    type="url"
                    name="github"
                    value={form.github}
                    onChange={handleChange}
                    placeholder="https://github.com/..."
                    className={`h-[52px] ${INPUT_CLASS}`}
                  />
                </FormField>

                <FormField id="message" label="Message" icon={MessageSquareText} optional className="sm:col-span-2">
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about yourself, your projects, skills or why you want to join CodeCPS..."
                    className={`min-h-[140px] resize-y py-3.5 ${INPUT_CLASS}`}
                  />
                </FormField>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-[14px] border border-red-200 bg-red-50 px-4 py-3 text-[14px] font-medium text-red-700 sm:col-span-2"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}

                <p className="flex gap-3 rounded-[14px] bg-[#f6f9ff] p-4 text-[13px] leading-5 text-[#5b6b8c] sm:col-span-2">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#1662f0]" />
                  By submitting this application, you confirm that the
                  information provided is accurate and can be used by CodeCPS
                  Technologies for internship evaluation and communication.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    cx-shine
                    group
                    inline-flex
                    h-[54px]
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-full
                    bg-[#0b63f6]
                    text-[16px]
                    font-medium
                    text-white
                    shadow-[0_16px_34px_-14px_rgba(11,99,246,0.85)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#0954d4]
                    disabled:cursor-not-allowed
                    disabled:opacity-70
                    disabled:hover:translate-y-0
                    sm:col-span-2
                  "
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Submitting Application...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Submit Internship Application
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

export default InternshipForm;
