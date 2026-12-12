import Link from "next/link";
import { Suspense } from "react";
import { serverGet, staticAsset } from "@/lib/api";
import SectionHeading from "@/components/SectionHeading";
import ProjectsSection from "@/components/ProjectsSection";
import { Spinner } from "@/components/Feedback";
import Copyright from "@/components/Copyright";
import ContactForm from "@/components/ContactForm";
import HeroAtmosphere from "@/components/HeroAtmosphere";
import ScrollStamp from "@/components/ScrollStamp";
import SpotlightCard from "@/components/SpotlightCard";
import Reveal from "@/components/Reveal";
import { FaRocket } from "react-icons/fa";

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <Suspense
        fallback={
          <div className="min-h-screen pt-28 flex items-center justify-center">
            <Spinner label="Loading portfolio" />
          </div>
        }
      >
        <HomeContent />
      </Suspense>
    </main>
  );
}

const SKILL_GROUPS = [
  { key: "Primary skills", icon: "★", accent: "blue" },
  { key: "Database & Backend", icon: "▣", accent: "violet" },
  { key: "Front End Development", icon: "◈", accent: "emerald" },
  { key: "Cloud & DevOps", icon: "☁", accent: "cyan" },
  { key: "Development Tools", icon: "⌘", accent: "violet" },
  { key: "Soft Skills", icon: "❖", accent: "emerald" },
];

const SKILL_ACCENT_STYLES = {
  blue: {
    badge: "bg-accentSoft text-accentHover",
  },
  violet: {
    badge: "bg-violetSoft text-violetAccent",
  },
  emerald: {
    badge: "bg-emeraldSoft text-emeraldAccent",
  },
  cyan: {
    badge: "bg-cyanSoft text-cyanAccent",
  },
};

const EXPERIENCE_MARKERS = ["bg-accent", "bg-violetAccent", "bg-cyanAccent", "bg-emeraldAccent"];
const EXPERIENCE_DURATION_STYLES = [
  "bg-accentSoft text-accentHover",
  "bg-violetSoft text-violetAccent",
  "bg-cyanSoft text-cyanAccent",
  "bg-emeraldSoft text-emeraldAccent",
];

async function HomeContent() {
  const resumeRes = await serverGet("/resume");
  const resume = resumeRes?.data || null;
  const info = resume?.personal_info || {};
  const name = info.name || "Vishnu Sayanth";
  const yoe = info.yoe;
  const skills = resume?.skills || {};
  const experience = resume?.experience || [];
  const projects = resume?.projects || [];

  const stats = [
    {
      index: "01",
      value: `${yoe}+`,
      label: "Years in Software Development",
      accent: "text-ink",
      bar: "from-blue-400 to-cyan-400",
    },
    {
      index: "02",
      value: `${projects.length + 7}+`,
      label: "Products Shipped",
      accent: "text-accentHover",
      bar: "from-blue-500 to-indigo-500",
    },
    {
      index: "03",
      value: "99.9%",
      label: "Uptime Architected",
      accent: "text-violetAccent",
      bar: "from-indigo-400 to-violet-500",
    },
    {
      index: "04",
      value: "Zero",
      label: "Critical Incidents",
      accent: "text-emeraldAccent",
      bar: "from-cyan-400 to-emerald-400",
    },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        id="hero"
        className="min-h-screen relative flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-6 lg:px-10 overflow-hidden"
      >
        <HeroAtmosphere />

        <div className="max-w-6xl mx-auto relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy — Left on desktop */}
            <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
              <div className="hero-enter inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accentSoft border border-hairlineStrong text-xs code-font text-accentHover mb-7">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyanAccent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyanAccent" />
                </span>
                <span className="tracking-wide">
                  Available for high-impact engineering roles &amp; advisory
                </span>
              </div>

              <h1 className="hero-enter-delay-1 font-display text-4xl sm:text-6xl xl:text-[4.4rem] font-bold tracking-[-0.03em] text-ink leading-[1.05] mb-7">
                <span className="gradient-text-animated">Architecting</span>{" "}
                Robust Systems &amp; Apps.
              </h1>

              <p className="hero-enter-delay-2 text-base sm:text-lg text-inkSecondary max-w-2xl mx-auto lg:mx-0 mb-10 leading-[1.75]">
                Hey there! Let’s skip the usual clichés. I build software — from
                the first scribble on a whiteboard to watching pods behave (or
                misbehave) in a Kubernetes cluster. Whether it&apos;s planning,
                designing, coding, deploying, or leading any phase in between, I
                get things done. I care about writing clean, maintainable code
                and building systems that actually scale. If something&apos;s
                broken, I’m usually already fixing it.
              </p>

              <div className="hero-enter-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/#projects"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full btn-primary font-medium text-sm inline-flex items-center justify-center gap-2.5"
                >
                  <span>Explore Projects</span>
                  <span aria-hidden="true" className="text-base leading-none">
                    ↓
                  </span>
                </Link>
                <Link
                  href="/#contact"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full btn-secondary font-medium text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Start a Conversation</span>
                  <span aria-hidden="true" className="text-xs text-cyanAccent">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            {/* Animated Conic-Halo Portrait — Top on mobile, Right on desktop */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end order-1 lg:order-2 hero-enter-delay-1">
              <div className="relative group">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-[2.6rem] opacity-70 blur-2xl pointer-events-none transition-opacity duration-500 group-hover:opacity-95"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.35), rgba(139, 92, 246, 0.28) 55%, transparent 80%)",
                  }}
                />
                <div className="portrait-halo w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-[22rem]">
                  <div className="portrait-halo-inner w-full h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={staticAsset("/static/img/me/dp.png")}
                      alt={name}
                      className="w-full h-full rounded-[1.5rem] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                </div>

                {/* Floating location badge */}
                <div className="absolute -bottom-4 -left-4 sm:-left-6 px-4 py-2 rounded-2xl surface-panel flex items-center gap-2.5 animate-float-gentle z-10">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emeraldAccent opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emeraldAccent" />
                  </span>
                  <span className="code-font text-xs font-medium text-ink">
                    {info.location || "Remote / Global"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats + Rotating Scroll Stamp */}
          <div className="mt-16 sm:mt-20 flex flex-col lg:flex-row lg:items-end gap-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
              {stats.map((stat, idx) => (
                <SpotlightCard
                  key={stat.index}
                  className="p-5 rounded-2xl"
                  style={{
                    animation: `heroEnter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${0.26 + idx * 0.08}s both`,
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`w-8 h-[3px] rounded-full bg-gradient-to-r ${stat.bar}`}
                      aria-hidden="true"
                    />
                    <span className="code-font text-[10px] text-inkMuted">
                      {stat.index}
                    </span>
                  </div>
                  <div
                    className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${stat.accent} mb-1`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-inkSecondary leading-snug">
                    {stat.label}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <div className="hidden lg:flex shrink-0 pl-2">
              <ScrollStamp targetId="about" />
            </div>
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────── */}
      <section id="about" className="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeading number="01" title="About Me" eyebrow="Profile" />
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <Reveal delay={60} className="lg:col-span-7 space-y-6">
              <p className="text-lg sm:text-xl text-ink leading-relaxed font-medium">
                {resume?.summary ||
                  "I bridge the gap between high-performance cloud backends and pristine user experiences. Over my career, I've designed and scaled systems handling millions of requests with strict performance requirements."}
              </p>
              <p className="text-base sm:text-lg text-inkSecondary leading-[1.8]">
                My core philosophy centers on clean architecture, relentless
                automation via CI/CD pipelines, and crafting intuitive,
                responsive interfaces that feel instantaneous.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {[
                  "#python",
                  "#react",
                  "#kubernetes",
                  "#system-design",
                  "#architecture",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-surface border border-hairline text-xs text-inkSecondary code-font hover:text-cyanAccent hover:border-hairlineStrong hover:-translate-y-0.5 transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140} className="lg:col-span-5">
              <SpotlightCard className="p-7 rounded-3xl">
                <div
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl pointer-events-none"
                  style={{ background: "var(--accent-primary-soft)" }}
                />
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-xl font-bold text-ink flex items-center gap-2.5">
                    <span className="text-cyanAccent code-font text-base">{">_"}</span>
                    <span>Quick Profile</span>
                  </h3>
                  <span className="code-font text-[10px] uppercase tracking-widest text-inkMuted">
                    INFO
                  </span>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex justify-between items-center border-b border-hairline pb-3.5">
                    <span className="text-inkMuted code-font text-xs uppercase tracking-wider">
                      Location
                    </span>
                    <span className="text-ink font-medium">
                      {info.location || "Remote / Global"}
                    </span>
                  </li>
                  <li className="flex justify-between items-center border-b border-hairline pb-3.5">
                    <span className="text-inkMuted code-font text-xs uppercase tracking-wider">
                      Focus
                    </span>
                    <span className="text-ink font-medium">
                      Full Stack &amp; Cloud
                    </span>
                  </li>
                  <li className="flex justify-between items-center pb-1">
                    <span className="text-inkMuted code-font text-xs uppercase tracking-wider">
                      Status
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emeraldSoft text-emeraldAccent text-xs font-semibold code-font">
                      <span className="w-1.5 h-1.5 rounded-full bg-emeraldAccent animate-pulse" />
                      <span>Active</span>
                    </span>
                  </li>
                </ul>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Experience ───────────────────────────────────────── */}
      <section
        id="experience"
        className="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative border-y border-hairline bg-elevated/45"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeading
              number="02"
              title="Professional Experience"
              eyebrow="Career Trajectory"
            />
          </Reveal>

          <div className="relative space-y-6 before:content-[''] before:absolute before:left-[15px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-blue-500/70 before:via-violet-500/60 before:to-cyan-400/50 pl-10 sm:pl-14">
            {experience.map((job, i) => {
              const markerColor = EXPERIENCE_MARKERS[i % EXPERIENCE_MARKERS.length];
              const durationStyle =
                EXPERIENCE_DURATION_STYLES[i % EXPERIENCE_DURATION_STYLES.length];
              return (
                <Reveal key={job.company} delay={Math.min(i * 65, 260)}>
                  <div className="relative group">
                    <div
                      aria-hidden="true"
                      className={`absolute -left-[33px] sm:-left-[45px] top-7 w-4 h-4 rounded-full ring-4 ring-canvas transition-transform duration-300 group-hover:scale-125 shadow-md ${markerColor}`}
                    />

                    <SpotlightCard className="p-6 sm:p-7 rounded-3xl">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {job.logo && (
                            <div className="w-13 h-13 rounded-2xl bg-white p-2 border border-black/5 shadow-sm shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={job.logo}
                                alt={job.company}
                                className="w-full h-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight group-hover:text-accentHover transition-colors">
                              {job.role}
                            </h3>
                            <p className="text-sm text-inkSecondary mt-0.5">
                              <span className="font-medium text-ink">
                                {job.company}
                              </span>{" "}
                              <span className="text-inkMuted">·</span>{" "}
                              {job.location}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold code-font w-fit shrink-0 ${durationStyle}`}
                        >
                          {job.duration}
                        </span>
                      </div>

                      {job.clients?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2.5 mt-5 pt-4 border-t border-hairline">
                          <span className="text-[11px] uppercase tracking-wider text-inkMuted code-font mr-1">
                            Clients
                          </span>
                          {job.clients.map((c) => (
                            <span
                              key={c.name}
                              className="inline-flex items-center gap-2 text-xs font-medium text-ink bg-subtle border border-hairline px-3 py-1.5 rounded-xl"
                            >
                              {c.logo && (
                                <span className="w-5 h-5 rounded-md bg-white p-0.5 flex items-center justify-center shrink-0">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={c.logo}
                                    alt={c.name}
                                    className="w-full h-full object-contain"
                                  />
                                </span>
                              )}
                              <span>{c.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </SpotlightCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Skills ───────────────────────────────────────────── */}
      <section id="skills" className="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeading
              number="03"
              title="Technical Arsenal"
              eyebrow="Capabilities"
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_GROUPS.map(({ key, icon, accent }, idx) => {
              const items = skills[key];
              if (!items?.length) return null;
              const style = SKILL_ACCENT_STYLES[accent];
              return (
                <Reveal key={key} delay={Math.min(idx * 65, 260)}>
                  <SpotlightCard className="h-full p-6 rounded-3xl flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-hairline">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 ${style.badge}`}
                          aria-hidden="true"
                        >
                          {icon}
                        </span>
                        <h3 className="font-display text-lg font-bold text-ink truncate">
                          {key}
                        </h3>
                      </div>
                      <span className="code-font text-[11px] text-inkMuted shrink-0">
                        {String(items.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {items.map((s) => (
                        <span
                          key={s.name}
                          className="px-3 py-1.5 rounded-xl bg-subtle border border-hairline text-xs text-ink font-medium code-font inline-flex items-center gap-2 hover:bg-surfaceHover hover:border-hairlineStrong hover:-translate-y-0.5 transition-all"
                        >
                          {s.logo && (
                            <span className="w-5 h-5 rounded-md bg-white p-0.5 flex items-center justify-center shrink-0">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={s.logo}
                                alt=""
                                className="w-full h-full object-contain"
                              />
                            </span>
                          )}
                          <span>{s.name}</span>
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Projects ─────────────────────────────────────────── */}
      <ProjectsSection initialProjects={projects} />

      {/* ── Contact ──────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[28rem] rounded-full blur-3xl pointer-events-none opacity-80 animate-aurora-drift"
          style={{
            background:
              "radial-gradient(ellipse, rgba(59, 130, 246, 0.22) 0%, rgba(139, 92, 246, 0.18) 45%, transparent 72%)",
          }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          <Reveal className="text-center mb-14">
            <div className="w-14 h-14 rounded-2xl bg-accentSoft border border-hairlineStrong text-accentHover flex items-center justify-center text-2xl mx-auto mb-6 shadow-lg shadow-blue-500/20 animate-float-gentle">
              <FaRocket />
            </div>
            <p className="code-font text-xs uppercase tracking-[0.2em] text-cyanAccent mb-3">
              05 · Get in Touch
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.06] mb-5">
              Let&apos;s build something{" "}
              <span className="gradient-text-animated">exceptional.</span>
            </h2>
            <p className="text-inkSecondary max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
              Whether you have a groundbreaking project in mind or want to
              discuss engineering leadership — send a message or reach out on
              any of the platforms.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <SpotlightCard className="p-6 sm:p-10 rounded-[2rem]">
              <div className="grid md:grid-cols-[240px_1fr] gap-8 md:gap-12 items-start">
                <div className="flex flex-col items-stretch gap-3">
                  <p className="code-font text-[11px] uppercase tracking-[0.18em] text-inkMuted mb-1 text-left">
                    Elsewhere
                  </p>
                  {info.github && (
                    <a
                      href={info.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-subtle border border-hairline text-ink hover:border-hairlineStrong hover:bg-surfaceHover hover:-translate-y-0.5 transition-all"
                    >
                      <span className="flex items-center gap-3">
                        <svg
                          className="w-5 h-5 fill-current"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                        </svg>
                        <span className="text-sm font-medium">GitHub</span>
                      </span>
                      <span className="text-inkMuted group-hover:text-cyanAccent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                        ↗
                      </span>
                    </a>
                  )}
                  {info.linkedin && (
                    <a
                      href={info.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-subtle border border-hairline text-ink hover:border-hairlineStrong hover:bg-surfaceHover hover:-translate-y-0.5 transition-all"
                    >
                      <span className="flex items-center gap-3">
                        <svg
                          className="w-5 h-5 fill-[#0a66c2]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z" />
                        </svg>
                        <span className="text-sm font-medium">LinkedIn</span>
                      </span>
                      <span className="text-inkMuted group-hover:text-accentHover group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                        ↗
                      </span>
                    </a>
                  )}
                  {info.instagram && (
                    <a
                      href={info.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-subtle border border-hairline text-ink hover:border-hairlineStrong hover:bg-surfaceHover hover:-translate-y-0.5 transition-all"
                    >
                      <span className="flex items-center gap-3">
                        <svg
                          className="w-5 h-5 fill-[#e1306c]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.66.67 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
                        </svg>
                        <span className="text-sm font-medium">Instagram</span>
                      </span>
                      <span className="text-inkMuted group-hover:text-violetAccent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                        ↗
                      </span>
                    </a>
                  )}
                </div>

                <ContactForm />
              </div>
            </SpotlightCard>
          </Reveal>

          <Copyright name={name} />
        </div>
      </section>
    </>
  );
}
