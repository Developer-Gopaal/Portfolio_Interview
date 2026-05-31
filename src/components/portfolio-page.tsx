"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiMenu, FiMail } from "react-icons/fi";
import type { IconType } from "react-icons";
import {
  aiTech,
  backendTech,
  cloudTech,
  contactDefaults,
  databaseTech,
  experienceBullets,
  frontendTech,
  heroStats,
  services,
  socials,
} from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

const navigation = ["Home", "About", "Skills", "Experience", "Contact"] as const;

function TechnologyChip({ name, icon: Icon }: { name: string; icon?: IconType }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.035] px-4 py-3 text-sm text-white/90 transition duration-300 hover:border-white/16 hover:bg-white/[0.05]">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/8 bg-white/[0.04] text-white/90">
        {Icon ? <Icon className="h-4 w-4" /> : <span className="text-[10px] font-semibold tracking-[0.22em] text-white/80">{name.slice(0, 2).toUpperCase()}</span>}
      </span>
      <span>{name}</span>
    </div>
  );
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-white/20" />
        <p className="text-xs uppercase tracking-[0.32em] text-white/45">{eyebrow}</p>
      </div>
      <h2 className="fluid-heading text-balance font-medium text-white">{title}</h2>
      <p className="fluid-body max-w-2xl text-white/68">{description}</p>
    </div>
  );
}

export default function PortfolioPage() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const spotlightTech = frontendTech.slice(0, 4);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (reduceMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: coarsePointer ? 0.9 : 1.05,
      smoothWheel: true,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });

    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };

    frame = window.requestAnimationFrame(raf);

    if (!reduceMotion) {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
            },
          },
        );
      });
    }

    const root = rootRef.current;

    const updatePointer = (event: PointerEvent) => {
      if (!root) {
        return;
      }

      const rect = root.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      root.style.setProperty("--pointer-x", `${Math.max(0, Math.min(100, x))}%`);
      root.style.setProperty("--pointer-y", `${Math.max(0, Math.min(100, y))}%`);
    };

    if (!coarsePointer) {
      root?.addEventListener("pointermove", updatePointer);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      if (!coarsePointer) {
        root?.removeEventListener("pointermove", updatePointer);
      }
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(contactDefaults.subject);
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`);
    window.location.href = `mailto:${contactDefaults.email}?subject=${subject}&body=${body}`;
  }

  return (
    <main ref={rootRef} className="relative overflow-hidden bg-black text-white" style={{ ["--pointer-x" as string]: "50%", ["--pointer-y" as string]: "20%" }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />
        <div className="absolute -left-32 top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-white/[0.06] blur-3xl" />
        <div className="absolute right-[-8rem] top-[14rem] h-[26rem] w-[26rem] rounded-full bg-white/[0.05] blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-white/[0.04] blur-3xl" />
      </div>
      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <header className="liquid-nav sticky top-3 z-50 rounded-[1.4rem] px-4 py-3 sm:top-4 sm:rounded-[1.8rem] glass-lift">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <a href="#home" className="focus-ring text-xs font-medium uppercase tracking-[0.24em] text-white/92 sm:text-sm">
              Gopal
            </a>
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {navigation.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="focus-ring glass-chip rounded-full px-4 py-2 text-sm text-white/74 glass-lift hover:text-white"
                >
                  {item}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              className="focus-ring glass-chip glass-lift inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm text-white"
            >
              Contact
              <FiArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </header>
      </div>

      <section id="home" className="section-padding pt-12 sm:pt-16 lg:pt-20">
        <div className="layout-grid grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-10">
          <div data-reveal className="space-y-8">
            <div className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/72 glass-lift">
              <span className="h-2 w-2 rounded-full bg-white/80" />
              Full Stack Developer
            </div>
            <div className="glass-panel max-w-4xl space-y-5 rounded-[1.5rem] p-5 sm:space-y-6 sm:rounded-[2rem] sm:p-8 lg:p-10 glass-lift">
              <h1 className="fluid-display text-balance font-medium text-white">
                Full Stack Developer Building Scalable Digital Products
              </h1>
              <p className="fluid-body max-w-3xl text-white/70 sm:text-xl">
                I design and develop scalable web applications using modern technologies across frontend, backend, databases, DevOps, cloud infrastructure, and AI-powered solutions.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#skills"
                className="focus-ring glass-chip glass-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                View Skills
                <FiArrowUpRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="focus-ring glass-chip glass-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                Contact Me
              </motion.a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {spotlightTech.map((technology) => (
                <div key={technology.name} className="glass-chip rounded-2xl px-4 py-3 glass-lift">
                  <TechnologyChip name={technology.name} icon={technology.icon} />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="focus-ring glass-chip glass-lift group inline-flex h-12 w-12 items-center justify-center rounded-full text-white/78 hover:text-white"
                >
                  <Icon className="h-4 w-4 transition group-hover:scale-110" />
                </motion.a>
              ))}
            </div>
          </div>

          <div data-reveal className="grid gap-4">
            <div className="glass-panel rounded-[1.5rem] p-4 sm:rounded-[2rem] sm:p-5 glass-lift">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Profile Snapshot</p>
                <FiMenu className="h-4 w-4 text-white/45" />
              </div>
              <div className="space-y-6 pt-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-white/45">Name</p>
                  <p className="mt-2 text-2xl font-medium text-white">Gopal</p>
                </div>
                <p className="max-w-sm text-sm leading-6 text-white/70">
                  Experienced Full Stack Developer passionate about building scalable applications, solving complex problems, and continuously learning modern technologies.
                </p>
                <p className="max-w-sm text-sm leading-6 text-white/60">
                  I stay up-to-date with emerging trends in software engineering, cloud infrastructure, artificial intelligence, machine learning, and modern development practices.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="surface-panel rounded-[1.4rem] p-4 sm:rounded-[1.6rem] sm:p-5 glass-lift">
                  <p className="text-3xl font-medium tracking-tighter text-white">{stat.value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/58">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-padding">
        <div className="layout-grid grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionTitle
            eyebrow="About"
            title="A calm, technical portfolio built for trust, clarity, and high signal communication."
            description="Gopal is a Full Stack Developer who values thoughtful systems, strong interfaces, and software that feels reliable from the first interaction."
          />
          <div data-reveal className="surface-panel rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8 glass-lift">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-white/42">Name</p>
                <p className="mt-3 text-2xl font-medium">Gopal</p>
              </div>
              <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-white/42">Focus</p>
                <p className="mt-3 text-2xl font-medium">Scalable web products</p>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-base leading-7 text-white/70">
              <p>
                Experienced Full Stack Developer passionate about building scalable applications, solving complex problems, and continuously learning modern technologies.
              </p>
              <p>
                I stay up-to-date with emerging trends in software engineering, cloud infrastructure, artificial intelligence, machine learning, and modern development practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-padding">
        <div className="layout-grid space-y-10">
          <SectionTitle
            eyebrow="Skills"
            title="A complete stack, organized by the systems I build and the outcomes they support."
            description="Every category is kept visually consistent so the focus stays on readable structure rather than decoration."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[
              ["Frontend", frontendTech],
              ["Backend", backendTech],
              ["Databases", databaseTech],
              ["DevOps & Cloud", cloudTech],
              ["AI & ML", aiTech],
            ].map(([label, techs]) => (
              <div key={label as string} data-reveal className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-6 glass-lift">
                <div className="flex items-center justify-between border-b border-white/8 pb-4">
                  <h3 className="text-xl font-medium text-white">{label as string}</h3>
                  <span className="text-xs uppercase tracking-[0.26em] text-white/40">{(techs as typeof frontendTech).length} tools</span>
                </div>
                <div className="mt-5 grid gap-3">
                  {(techs as typeof frontendTech).map((technology) => (
                    <div key={technology.name} className="glass-chip rounded-2xl px-4 py-3 glass-lift">
                      <TechnologyChip name={technology.name} icon={technology.icon} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section-padding">
        <div className="layout-grid grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Experience"
            title="Practical delivery across product, infrastructure, and the systems that keep software stable."
            description="The emphasis here is on the capabilities recruiters and clients care about most: scale, performance, and execution quality."
          />
          <div data-reveal className="surface-panel rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8 glass-lift">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/42">Role</p>
                <h3 className="mt-2 text-2xl font-medium text-white">Full Stack Developer</h3>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.26em] text-white/55">
                Production-focused
              </div>
            </div>
            <div className="mt-6 grid gap-4">
              {experienceBullets.map((item) => (
                <div key={item} className="glass-chip rounded-3xl p-5 text-white/78 glass-lift">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-padding">
        <div className="layout-grid space-y-10">
          <SectionTitle
            eyebrow="Services"
            title="Engagements that fit startups, founders, agencies, and teams that need dependable execution."
            description="The service list is intentionally broad to make the portfolio useful for different hiring and freelance scenarios."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service} data-reveal className="glass-chip rounded-2xl px-5 py-4 text-sm text-white/80 glass-lift">
                {service}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-padding pb-24">
        <div className="layout-grid grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6" data-reveal>
            <SectionTitle
              eyebrow="Contact"
              title="Let’s Build Something Great Together"
              description="Open to freelance opportunities, contract work, startup collaborations, and full-time opportunities."
            />
            <div className="glass-panel space-y-4 rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-6 glass-lift">
              <a href="mailto:gopaldas3880@gmail.com" className="focus-ring flex items-center gap-3 text-sm text-white/80 transition hover:text-white">
                <FiMail className="h-4 w-4" />
                gopaldas3880@gmail.com
              </a>
              <a href="https://github.com/Developer-Gopaal" target="_blank" rel="noreferrer" className="focus-ring flex items-center gap-3 text-sm text-white/80 transition hover:text-white">
                <FiArrowUpRight className="h-4 w-4" />
                github.com/Developer-Gopaal
              </a>
              <a href="https://www.linkedin.com/in/gopaldas006" target="_blank" rel="noreferrer" className="focus-ring flex items-center gap-3 text-sm text-white/80 transition hover:text-white">
                <FiArrowUpRight className="h-4 w-4" />
                linkedin.com/in/gopaldas006
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 text-sm text-white/76 transition hover:bg-white/[0.08] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <form data-reveal onSubmit={submitContact} className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8 glass-lift">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.28em] text-white/45">Name</span>
                <input
                  value={formState.name}
                  onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))}
                  required
                  className="focus-ring glass-chip w-full rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/32"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.28em] text-white/45">Email</span>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))}
                  required
                  className="focus-ring glass-chip w-full rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/32"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="mt-4 block space-y-2">
              <span className="text-xs uppercase tracking-[0.28em] text-white/45">Message</span>
              <textarea
                value={formState.message}
                onChange={(event) => setFormState((current) => ({ ...current, message: event.target.value }))}
                required
                rows={7}
                className="focus-ring glass-chip w-full rounded-3xl px-4 py-3 text-sm text-white placeholder:text-white/32"
                placeholder="Tell me about your project, timeline, and goals."
              />
            </label>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/50">Premium contact form using your email client for delivery.</p>
              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="focus-ring glass-chip glass-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                Send Message
                <FiArrowUpRight className="h-4 w-4" />
              </motion.button>
            </div>
          </form>
        </div>
      </section>

      <footer className="section-padding pt-0">
        <div className="layout-grid flex flex-col gap-4 border-t border-white/8 pt-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>Gopal · Full Stack Developer</p>
          <p>Minimal, timeless, and built for recruiter trust.</p>
        </div>
      </footer>
    </main>
  );
}