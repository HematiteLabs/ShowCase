"use client";

import {
  motion,
  useReducedMotion,
  useInView,
  type Variants,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MoveUpRight, Mail } from "lucide-react";
import { useRef } from "react";
import type { PortfolioProject, SiteContent } from "@/lib/site-copy";

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .75A11.25 11.25 0 0 0 8.44 22.67c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.32-3.79-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.65 1.22 3.3.93.1-.73.4-1.22.72-1.5-2.5-.28-5.14-1.25-5.14-5.56 0-1.23.44-2.23 1.16-3.01-.11-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15A10.8 10.8 0 0 1 12 6.36c.96 0 1.92.13 2.82.38 2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.69.12 2.98.72.78 1.15 1.78 1.15 3.01 0 4.32-2.64 5.28-5.15 5.56.41.35.77 1.03.77 2.09v2.9c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  );
}

function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.5-3.92 3.8-3.92 1.1 0 2.25.2 2.25.2v2.5h-1.27c-1.25 0-1.64.78-1.64 1.58v1.86h2.78l-.44 2.91h-2.34V22C18.34 21.24 22 17.08 22 12.06Z" />
    </svg>
  );
}

function InstagramIcon({
  size = 16,
  strokeWidth = 1.7,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}



// CSS-transform animations keep the metallic artwork lightweight on mobile.
function OrbitalThreads() {
  const tracks = ["front", "middle", "back"] as const;

  return (
    <div className="metal-threads" aria-hidden="true">
      {tracks.map((track) => (
        <div className={`metal-thread metal-thread-${track}`} key={track}>
          <svg viewBox="0 0 560 560" fill="none" focusable="false">
            <defs>
              <linearGradient id={`metal-thread-${track}-color`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f0d6c9" stopOpacity="0.12" />
                <stop offset="24%" stopColor="#e6c9b6" stopOpacity="0.85" />
                <stop offset="51%" stopColor="#c8ccd5" stopOpacity="0.28" />
                <stop offset="79%" stopColor="#c9a4a6" stopOpacity="0.74" />
                <stop offset="100%" stopColor="#eef0f4" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            <circle
              cx="280"
              cy="280"
              r="235"
              stroke={`url(#metal-thread-${track}-color)`}
              strokeWidth="1.6"
            />
            <circle
              cx="280"
              cy="280"
              r="221"
              stroke={`url(#metal-thread-${track}-color)`}
              strokeWidth="0.6"
              strokeDasharray="8 15"
              opacity="0.65"
            />
            <circle cx="515" cy="280" r="3.5" fill="#d5af91" />
            <circle cx="45" cy="280" r="1.8" fill="#d6dbe3" />
          </svg>
        </div>
      ))}
    </div>
  );
}

type OrePlacement = "work-left" | "work-right" | "contact" | "social-left" | "social-right";

function HematiteSculpture({ placement }: { placement: OrePlacement }) {
  const faceId = `hematite-face-${placement}`;

  return (
    <div className={`ore-sculpture ore-sculpture-${placement}`} aria-hidden="true">
      <div className="ore-sculpture-body">
        <svg viewBox="0 0 210 240" fill="none" focusable="false">
          <defs>
            <linearGradient id={faceId} x1="12%" y1="6%" x2="91%" y2="95%">
              <stop offset="0%" stopColor="#d9d5da" />
              <stop offset="31%" stopColor="#8b8693" />
              <stop offset="62%" stopColor="#313342" />
              <stop offset="100%" stopColor="#b08880" />
            </linearGradient>
          </defs>
          <path d="M97 4 170 38 204 126 154 223 62 234 5 155 27 49Z" fill={`url(#${faceId})`} />
          <path d="M97 4 110 106 27 49Z" fill="#d1c2bc" />
          <path d="M27 49 110 106 5 155Z" fill="#585662" />
          <path d="M97 4 170 38 110 106Z" fill="#aaa5b0" />
          <path d="M170 38 204 126 110 106Z" fill="#464653" />
          <path d="M204 126 154 223 110 106Z" fill="#8b7c82" />
          <path d="M154 223 62 234 110 106Z" fill="#272b38" />
          <path d="M62 234 5 155 110 106Z" fill="#3b3d48" />
          <path d="M97 4 110 106 154 223M27 49 110 106 204 126M5 155 110 106"
                stroke="#f2e7e1" strokeWidth="1" strokeOpacity="0.31" />
        </svg>
      </div>
    </div>
  );
}

function MagneticCTA({ href, className, children, external }: {
  href: string; className?: string; children: React.ReactNode; external?: boolean;
}) {
  return <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
}

function Tilt({children}: {children: React.ReactNode}) {
  return <div className="project-card-contents">{children}</div>;
}

function AnimatedLine() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      className="animated-line"
      aria-hidden="true"
      initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
      whileInView={reduceMotion ? undefined : { scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

function SectionNumber({
  value,
  position = "right",
}: {
  value: string;
  position?: "left" | "right";
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`section-number section-number-${position}`}
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={reduceMotion ? undefined : { opacity: 0.045 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <span>{value}</span>
    </motion.div>
  );
}

function SplitHeading({
  text,
  className,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const words = text.split(" ");
  const MotionTag = motion[Tag] as typeof motion.h2;

  return (
    <div ref={ref} style={{ display: "inline-block" }}>
      <MotionTag
        className={className}
        initial="hidden"
        animate={inView || reduceMotion ? "show" : "hidden"}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.06, delayChildren: 0.08 },
          },
        }}
        style={{ display: "inline-block" }}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="split-word"
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            style={{
              display: "inline-block",
              marginRight: "0.22em",
            }}
          >
            {word}
          </motion.span>
        ))}
      </MotionTag>
    </div>
  );
}

function HeroTitle({ text }: {text:string; reduceMotion: boolean | null}) {
  return <h1 className="hero-title">{text}</h1>;
}

function ProjectCard({
  project,
  index,
  badgeLabel,
  isOwn,
  visitLabel,
  cardVariants,
  reduceMotion,
}: {
  project: PortfolioProject;
  index: number;
  badgeLabel: string;
  isOwn: boolean;
  visitLabel: string;
  cardVariants?: Variants;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      className={`project-card project-card-${
        index % 2 === 0 ? "wide" : "narrow"
      }`}
      variants={cardVariants}
    >
      <Tilt>
        <a
          className="project-image-link"
          href={project.url}
          target="_blank"
          rel="noreferrer"
        >
          <div className="project-image-wrap">
            <img src={project.imageUrl} alt={project.name} className="project-image" loading="lazy" decoding="async" />
            <span className="project-number">
              {String(project.sortOrder).padStart(2, "0")}
            </span>
            <span
              className={`project-badge ${
                isOwn ? "project-badge-own" : "project-badge-client"
              }`}
            >
              {badgeLabel}
            </span>
            <span className="project-open" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </div>
          <div className="project-details">
            <div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            <span className="project-visit">
              {visitLabel}
              <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </div>
        </a>
      </Tilt>
    </motion.article>
  );
}

export function PublicSite({
  content,
  projects,
}: {
  content: SiteContent;
  projects: PortfolioProject[];
}) {
  const reduceMotion = useReducedMotion();

  const sortedProjects = [...projects].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
  const clientProjects = sortedProjects.filter(
    (p) => (p.category ?? "client") === "client"
  );
  const ownProjects = sortedProjects.filter((p) => p.category === "own");

  const reveal = reduceMotion
    ? { initial: false as const, whileInView: undefined, viewport: undefined }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
      };

  const gridVariants = reduceMotion
    ? undefined
    : {
        hidden: {},
        show: {
          transition: { staggerChildren: 0.1, delayChildren: 0.04 },
        },
      };

  const cardVariants = reduceMotion
    ? undefined
    : {
        hidden: { opacity: 0, y: 40 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
        },
      };

  return (
    <main className="studio" aria-label={content.brandName}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <motion.header
        className="topbar"
        initial={reduceMotion ? false : { opacity: 0, y: -18 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.a
          className="brand"
          href="#top"
          aria-label={content.brandName}
          whileHover={reduceMotion ? undefined : { x: 3 }}
        >
          <img src={content.logoUrl || "/hematite-mark.svg"} alt="" className="brand-mark" />
          <span>{content.brandName}</span>
        </motion.a>
        <nav className="navigation" aria-label={content.brandName}>
          {clientProjects.length > 0 && (
            <motion.a
              href="#client-work"
              whileHover={reduceMotion ? undefined : { y: -2 }}
            >
              {content.clientWorkTitle || "Client Work"}
            </motion.a>
          )}
          {ownProjects.length > 0 && (
            <motion.a
              href="#personal-projects"
              whileHover={reduceMotion ? undefined : { y: -2 }}
            >
              {content.ownProjectsTitle || "Projects"}
            </motion.a>
          )}
          {clientProjects.length === 0 && ownProjects.length === 0 && (
            <motion.a
              href="#work"
              whileHover={reduceMotion ? undefined : { y: -2 }}
            >
              {content.navProjects}
            </motion.a>
          )}
          <motion.a
            className="nav-contact"
            href="#contact"
            whileHover={reduceMotion ? undefined : { y: -2, x: 2 }}
          >
            {content.navContact}
            <MoveUpRight size={13} strokeWidth={1.7} aria-hidden="true" />
          </motion.a>
          <motion.a
            className="nav-instagram"
            href={content.socialInstagram}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${"@hematitelabs"}`}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          >
            <InstagramIcon size={15} strokeWidth={1.7} />
            <span className="nav-instagram-handle">{"@hematitelabs"}</span>
          </motion.a>
        </nav>
      </motion.header>

      <section className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {content.heroEyebrow}
          </p>
          <HeroTitle text={content.heroTitle} reduceMotion={reduceMotion} />
          <motion.p
            className="hero-subtitle"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4 }}
          >
            {content.heroSubtitle}
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52 }}
          >
            <MagneticCTA className="button button-primary" href="#work">
              {content.heroPrimaryCta}
              <ArrowDownRight size={16} strokeWidth={1.7} aria-hidden="true" />
            </MagneticCTA>
            <MagneticCTA
              className="text-link"
              href={`mailto:${content.contactEmail}`}
            >
              {content.heroSecondaryCta}
              <MoveUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </MagneticCTA>
          </motion.div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <OrbitalThreads />
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="orbit orbit-c" />
          <div className="ore-fragment ore-fragment-left">
            <svg viewBox="0 0 180 220" role="presentation"><defs><linearGradient id="oreLight" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e6ddd7"/><stop offset="0.36" stopColor="#84818a"/><stop offset="0.75" stopColor="#22232c"/><stop offset="1" stopColor="#b18e7d"/></linearGradient></defs><polygon points="90,4 162,50 174,146 112,212 36,196 5,106 40,33" fill="url(#oreLight)"/><polygon points="90,4 40,33 66,96 112,103 162,50" fill="#b4a6a3"/><polygon points="5,106 66,96 36,196" fill="#4f505c"/><polygon points="66,96 112,103 112,212 36,196" fill="#222630"/><polygon points="112,103 174,146 112,212" fill="#67636a"/><polygon points="162,50 174,146 112,103" fill="#d4aa92"/><path d="M90 4 66 96M40 33 112 103M5 106 112 103M66 96 112 212" fill="none" stroke="#f1ece6" strokeOpacity=".26"/></svg>
          </div>
          <div className="ore-fragment ore-fragment-right">
            <svg viewBox="0 0 180 220" role="presentation"><defs><linearGradient id="oreShadow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b4b2bf"/><stop offset=".47" stopColor="#454652"/><stop offset="1" stopColor="#151923"/></linearGradient></defs><polygon points="86 5 161 43 178 135 111 210 20 184 4 93" fill="url(#oreShadow)"/><polygon points="86 5 20 52 79 108 161 43" fill="#c0b0a7"/><polygon points="20 52 4 93 20 184 79 108" fill="#343944"/><polygon points="79 108 111 210 20 184" fill="#1c202d"/><polygon points="79 108 161 43 178 135 111 210" fill="#646573"/><path d="M86 5 79 108 111 210M4 93 79 108" stroke="#ecded7" strokeOpacity=".24" fill="none"/></svg>
          </div>
          <div className="art-core ore-core">
            <div className="ore-core-shine" />
            <img src={content.logoUrl || "/hematite-mark.svg"} alt="" className="hero-logo" decoding="async" />
          </div>

          <div className="art-point point-a" />
          <div className="art-point point-b" />
          <div className="art-point point-c" />
        </div>

        <a className="scroll-cue" href="#work">
          <span className="scroll-line" aria-hidden="true" />
          {content.navProjects}
        </a>
      </section>

      <section className="work-section" id="work">
        <HematiteSculpture placement="work-left" />
        <HematiteSculpture placement="work-right" />
        <SectionNumber value="01" position="right" />
        <motion.div className="section-heading" {...reveal}>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {content.projectsEyebrow}
            </p>
            <SplitHeading text={content.projectsTitle} className="split-h2" />
            {!reduceMotion && <AnimatedLine />}
          </div>
          <p className="section-description">{content.projectsDescription}</p>
        </motion.div>

        {sortedProjects.length > 0 ? (
          <div className="work-categories">
            {clientProjects.length > 0 && (
              <div className="work-subgroup" id="client-work">
                <div className="subgroup-header">
                  <span className="subgroup-dot subgroup-dot-client" aria-hidden="true" />
                  <h3 className="subgroup-title">
                    {content.clientWorkTitle || "Client Work"}
                  </h3>
                  <span className="subgroup-count">
                    {String(clientProjects.length).padStart(2, "0")}
                  </span>
                </div>

                <motion.div
                  className="project-grid"
                  variants={gridVariants}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView={reduceMotion ? undefined : "show"}
                  viewport={reduceMotion ? undefined : { once: true, amount: 0.08 }}
                >
                  {clientProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      badgeLabel={content.clientBadgeLabel || "Client Work"}
                      isOwn={false}
                      visitLabel={content.projectVisitLabel}
                      cardVariants={cardVariants}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                </motion.div>
              </div>
            )}

            {ownProjects.length > 0 && (
              <div
                className={`work-subgroup ${
                  clientProjects.length > 0 ? "work-subgroup-divided" : ""
                }`}
                id="personal-projects"
              >
                <div className="subgroup-header">
                  <span className="subgroup-dot subgroup-dot-own" aria-hidden="true" />
                  <h3 className="subgroup-title">
                    {content.ownProjectsTitle || "Personal Projects"}
                  </h3>
                  <span className="subgroup-count">
                    {String(ownProjects.length).padStart(2, "0")}
                  </span>
                </div>

                <motion.div
                  className="project-grid"
                  variants={gridVariants}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView={reduceMotion ? undefined : "show"}
                  viewport={reduceMotion ? undefined : { once: true, amount: 0.08 }}
                >
                  {ownProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      badgeLabel={content.ownBadgeLabel || "Studio Project"}
                      isOwn={true}
                      visitLabel={content.projectVisitLabel}
                      cardVariants={cardVariants}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                </motion.div>
              </div>
            )}
          </div>
        ) : (
          <motion.div className="empty-state" {...reveal}>
            <div className="empty-orbit" aria-hidden="true">
              <span />
            </div>
            <div>
              <h3>{content.projectsEmptyTitle}</h3>
              <p>{content.projectsEmptyDescription}</p>
              <a
                className="text-link"
                href={`mailto:${content.contactEmail}`}
              >
                {content.navContact}
                <MoveUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </section>

      <section className="contact-section" id="contact">
        <SectionNumber value="02" position="left" />
        <motion.div className="contact-panel" {...reveal}>
          <HematiteSculpture placement="contact" />
          <div className="contact-orbit" aria-hidden="true" />
          <div className="contact-ring-small" aria-hidden="true" />
          <div className="contact-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {content.contactEyebrow}
            </p>
            <SplitHeading
              text={content.contactTitle}
              className="split-h2 contact-split"
            />
            <p className="contact-description">{content.contactDescription}</p>
          </div>
          <div className="contact-actions">
            <MagneticCTA
              className="button button-light"
              href={`mailto:${content.contactEmail}`}
            >
              {content.contactButtonText}
              <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
            </MagneticCTA>
            <motion.a
              className="instagram-cta"
              href={content.socialInstagram}
              target="_blank"
              rel="noreferrer"
              aria-label={`Instagram ${"@hematitelabs"}`}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            >
              <InstagramIcon size={16} strokeWidth={1.7} />
              <span>{"@hematitelabs"}</span>
            </motion.a>
          </div>
          <span className="contact-mail">{content.contactEmail}</span>
        </motion.div>
      </section>


      <section className="social-section" id="social" aria-label="Connect with HematiteLabs">
        <HematiteSculpture placement="social-left" />
        <HematiteSculpture placement="social-right" />
        <div className="social-intro"><p className="eyebrow"><span className="eyebrow-dot" /> CONNECT WITH US</p><h2>{content.socialHeading}</h2><p>{content.socialDescription}</p></div>
        <div className="social-grid">
          {[
            { label: "GitHub", handle: "HematiteLabs", url: content.socialGitHub, icon: <GitHubIcon size={20} /> },
            { label: "Instagram", handle: "@hematitelabs", url: content.socialInstagram, icon: <InstagramIcon size={20} /> },
            { label: "Facebook", handle: "hematitelabs", url: content.socialFacebook, icon: <FacebookIcon size={20} /> },
            { label: "X", handle: "@hematitelabs", url: content.socialX, icon: <span className="social-x-icon">𝕏</span> },
            { label: "Email", handle: content.contactEmail, url: `mailto:${content.contactEmail}`, icon: <Mail size={20} /> },
          ].filter(item => item.url).map((item) => (
            <a key={item.label} href={item.url} target={item.label === "Email" ? undefined : "_blank"} rel={item.label === "Email" ? undefined : "noopener noreferrer"} className="social-card">
              <span className="social-card-icon">{item.icon}</span><span className="social-card-copy"><strong>{item.label}</strong><small>{item.handle}</small></span><ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <footer className="footer">
        <motion.a
          className="brand footer-brand"
          href="#top"
          aria-label={content.brandName}
          whileHover={reduceMotion ? undefined : { y: -2 }}
        >
          <span className="footer-brand-halo" aria-hidden="true" />
          <img src={content.logoUrl || "/hematite-mark.svg"} alt="" className="brand-mark" />
          <span>{content.brandName}</span>
        </motion.a>
        <p className="footer-copy">{content.footerTagline}</p>
<a className="owner-link footer-instagram" href="#social">Social channels <ArrowUpRight size={12} /></a>
        <motion.a
          className="owner-link"
          href="/admin"
          whileHover={reduceMotion ? undefined : { x: 3 }}
        >
          {content.footerOwnerAccess}
          <ArrowUpRight size={12} aria-hidden="true" />
        </motion.a>
      </footer>

      <style jsx global>{`
        .studio {
          --ink: #f0eef4;
          --muted: #9c9ba9;
          --surface: #15161e;
          --line: rgba(207, 232, 219, 0.12);
          --mint: #d5af91;
          --mint-deep: #c89d7f;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 100dvh;
          padding: 0 clamp(22px, 7.3vw, 112px);
          color: var(--ink);
          background:
            radial-gradient(
              ellipse at 73% 13%,
              rgba(95, 67, 87, 0.16),
              transparent 32%
            ),
            radial-gradient(
              ellipse at 0% 58%,
              rgba(57, 65, 102, 0.1),
              transparent 30%
            ),
            #090a11;
          font-family: "Avenir Next", Avenir, "Segoe UI", sans-serif;
        }
        .studio * {
          box-sizing: border-box;
        }
        .studio::before {
          position: absolute;
          z-index: -1;
          inset: 0;
          content: "";
          pointer-events: none;
          opacity: 0.2;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E");
        }

        .scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          z-index: 50;
          transform-origin: 0% 50%;
          background: linear-gradient(
            90deg,
            var(--mint-deep) 0%,
            var(--mint) 100%
          );
          box-shadow: 0 0 14px rgba(213, 175, 145, 0.65);
          pointer-events: none;
          will-change: transform;
        }

        .ambient {
          position: absolute;
          z-index: -1;
          width: 330px;
          height: 330px;
          border: 1px solid rgba(213, 175, 145, 0.07);
          border-radius: 50%;
          pointer-events: none;
        }
        .ambient-one {
          top: 790px;
          left: -260px;
          box-shadow:
            0 0 0 56px rgba(213, 175, 145, 0.018),
            0 0 0 112px rgba(213, 175, 145, 0.012);
        }
        .ambient-two {
          top: 1800px;
          right: -270px;
          width: 440px;
          height: 440px;
          box-shadow: 0 0 0 65px rgba(213, 175, 145, 0.016);
        }

        .section-number {
          position: absolute;
          z-index: 0;
          pointer-events: none;
          user-select: none;
          font-size: clamp(180px, 24vw, 340px);
          font-weight: 700;
          letter-spacing: -0.08em;
          line-height: 0.8;
          color: var(--mint);
          will-change: opacity;
        }
        .section-number span {
          display: inline-block;
        }
        .section-number-right {
          top: -30px;
          right: -40px;
        }
        .section-number-left {
          bottom: -60px;
          left: -40px;
        }

        .split-h2 {
          margin-bottom: 0;
          font-size: clamp(38px, 5vw, 66px);
          font-weight: 500;
          letter-spacing: -0.07em;
          line-height: 1;
          text-wrap: balance;
        }
        .contact-split {
          max-width: 620px;
          font-size: clamp(36px, 5vw, 62px);
        }
        .split-word {
          display: inline-block;
          will-change: transform, opacity;
        }

        .hero-title {
          max-width: 790px;
          margin-bottom: 28px;
          font-size: clamp(56px, 8vw, 112px);
          font-weight: 530;
          letter-spacing: -0.085em;
          line-height: 0.95;
          text-wrap: balance;
        }
        .h1-word {
          display: inline-block;
          will-change: transform, filter;
        }
        .h1-word-inner {
          display: inline-block;
          color: #f0eef4;
        }

        .topbar {
          width: 100%;
          height: 88px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--line);
        }
        .brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          color: var(--ink);
          text-decoration: none;
        }
        .brand span {
          font-size: 14px;
          font-weight: 650;
          letter-spacing: -0.035em;
        }
        .brand-mark {
          display: block;
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          border: 0;
          border-radius: 50%;
          object-fit: cover;
          clip-path: circle(50% at center);
          transition: box-shadow 0.35s ease, filter 0.35s ease;
        }
        .brand:hover .brand-mark {
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.25);
          filter: brightness(1.08);
        }
        .navigation {
          display: flex;
          align-items: center;
          gap: clamp(20px, 3.2vw, 44px);
        }
        .navigation a,
        .owner-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #bab9c6;
          text-decoration: none;
          font-size: 12px;
          transition: color 0.22s ease, letter-spacing 0.3s ease;
          position: relative;
        }
        .navigation a:hover,
        .owner-link:hover {
          color: var(--mint);
        }
        .navigation a:hover {
          letter-spacing: 0.04em;
        }
        .nav-contact {
          color: var(--mint) !important;
        }
        .navigation a::after {
          content: "";
          position: absolute;
          left: 0;
          right: 100%;
          bottom: -4px;
          height: 1px;
          background: var(--mint);
          transition: right 0.35s cubic-bezier(0.2, 0.7, 0.1, 1);
        }
        .navigation a:hover::after {
          right: 0;
        }
        .nav-instagram {
          padding: 6px 12px;
          border: 1px solid rgba(213, 175, 145, 0.28);
          border-radius: 999px;
          color: var(--mint) !important;
          transition:
            background-color 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }
        .nav-instagram:hover {
          background: rgba(213, 175, 145, 0.08);
          border-color: var(--mint);
          box-shadow: 0 8px 22px -16px rgba(213, 175, 145, 0.9);
        }
        .nav-instagram-handle {
          font-size: 11px;
          letter-spacing: -0.01em;
        }

        .hero {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(320px, 0.92fr);
          align-items: center;
          min-height: min(740px, calc(100svh - 88px));
          padding: 62px 0 100px;
        }
        .hero-copy {
          position: relative;
          z-index: 2;
          max-width: 730px;
          padding-bottom: 8px;
        }
        .hero-glow {
          position: absolute;
          z-index: 0;
          top: 12%;
          left: 5%;
          width: 440px;
          height: 440px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(213, 175, 145, 0.055),
            transparent 70%
          );
          filter: blur(20px);
          pointer-events: none;
          will-change: opacity;
        }
        .eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 24px;
          color: var(--mint);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.17em;
          line-height: 1.4;
          text-transform: uppercase;
        }
        .eyebrow-dot {
          width: 5px;
          height: 5px;
          flex: none;
          border-radius: 50%;
          background: var(--mint);
          box-shadow: 0 0 13px rgba(213, 175, 145, 0.65);
        }
        h1,
        h2,
        h3,
        p {
          margin-top: 0;
        }
        .hero-subtitle {
          max-width: 575px;
          margin-bottom: 34px;
          color: #aeb8b3;
          font-size: clamp(14px, 1.25vw, 16px);
          line-height: 1.8;
          letter-spacing: -0.01em;
        }
        .hero-actions {
          display: flex;
          align-items: center;
          gap: 27px;
        }

        .button {
          min-height: 47px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          border-radius: 3px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 650;
          transition:
            background-color 0.25s ease,
            color 0.25s ease,
            box-shadow 0.3s ease,
            border-color 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .button-primary {
          padding: 0 18px;
          color: #0b1711;
          background: var(--mint);
        }
        .button-primary:hover {
          background: #c3ffdd;
          box-shadow:
            0 0 0 1px rgba(213, 175, 145, 0.4),
            0 12px 30px -12px rgba(213, 175, 145, 0.55);
        }
        .ripple-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: inherit;
          pointer-events: none;
        }
        .ripple {
          position: absolute;
          width: 14px;
          height: 14px;
          margin-left: -7px;
          margin-top: -7px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.55);
          pointer-events: none;
        }
        .button-light .ripple {
          background: rgba(12, 23, 16, 0.35);
        }
        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #e1e8e3;
          text-decoration: none;
          font-size: 12px;
          transition: color 0.2s ease;
          position: relative;
        }
        .text-link:hover {
          color: var(--mint);
        }
        .text-link svg,
        .button svg,
        .project-visit svg {
          transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.1, 1);
        }
        .text-link:hover svg,
        .button:hover svg,
        .project-image-link:hover .project-visit svg {
          transform: translate(3px, -3px);
        }

        .hero-art {
          position: relative;
          display: grid;
          min-height: 490px;
          place-items: center;
          perspective: 850px;
        }
        .art-core {
          position: relative;
          z-index: 2;
          width: clamp(205px, 26vw, 320px);
          aspect-ratio: 1;
          display: grid;
          place-items: center;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 50%;
          background: #12131b;
          box-shadow:
            0 0 60px rgba(255, 255, 255, 0.05),
            inset 0 0 30px rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(18px);
          will-change: transform;
        }
        .art-core::before {
          position: absolute;
          inset: 12%;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }
        .hero-logo {
          width: 88%;
          height: 88%;
          border-radius: 50%;
          object-fit: cover;
          opacity: 1;
          will-change: transform;
        }
        .orbit {
          position: absolute;
          z-index: 1;
          border: 1px solid rgba(201, 181, 172, 0.23);
          border-radius: 50%;
          pointer-events: none;
          will-change: transform;
        }
        .orbit-a {
          width: 125%;
          height: 45%;
          border-color: rgba(201, 181, 172, 0.28);
        }
        .orbit-b {
          width: 112%;
          height: 61%;
          border-color: rgba(201, 181, 172, 0.14);
        }
        .orbit-c {
          width: 82%;
          height: 82%;
          border-color: rgba(201, 181, 172, 0.12);
        }
        .art-point {
          position: absolute;
          z-index: 3;
          border-radius: 50%;
          background: var(--mint);
        }
        .point-a {
          top: 21%;
          right: 17%;
          width: 6px;
          height: 6px;
          box-shadow: 0 0 14px rgba(213, 175, 145, 0.85);
        }
        .point-b {
          bottom: 23%;
          left: 12%;
          width: 4px;
          height: 4px;
          box-shadow: 0 0 12px rgba(213, 175, 145, 0.7);
        }
        .point-c {
          top: 57%;
          right: 7%;
          width: 3px;
          height: 3px;
          box-shadow: 0 0 10px rgba(213, 175, 145, 0.6);
        }
        .scroll-cue {
          position: absolute;
          left: 0;
          bottom: 28px;
          display: flex;
          align-items: center;
          gap: 11px;
          color: #84918b;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 0.04em;
        }
        .scroll-line {
          width: 35px;
          height: 1px;
          background: var(--mint-deep);
        }

        .work-section {
          position: relative;
          padding: 112px 0 128px;
          border-top: 1px solid var(--line);
        }
        .section-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 56px;
        }
        .section-heading .eyebrow {
          margin-bottom: 17px;
        }
        .section-heading h2,
        .contact-copy h2 {
          margin-bottom: 0;
          font-size: clamp(38px, 5vw, 66px);
          font-weight: 500;
          letter-spacing: -0.07em;
          line-height: 1;
          text-wrap: balance;
        }
        .animated-line {
          display: block;
          width: 58px;
          height: 2px;
          margin-top: 22px;
          background: linear-gradient(
            90deg,
            var(--mint),
            var(--mint-deep),
            transparent
          );
          border-radius: 2px;
          transform-origin: left center;
        }
        .section-description {
          max-width: 320px;
          margin-bottom: 5px;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.75;
        }

        /* Subgroups for Client Work & Personal Projects */
        .work-categories {
          display: flex;
          flex-direction: column;
          gap: 96px;
        }
        .work-subgroup {
          scroll-margin-top: 40px;
        }
        .work-subgroup-divided {
          padding-top: 76px;
          border-top: 1px solid var(--line);
        }
        .subgroup-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 34px;
        }
        .subgroup-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          flex: none;
        }
        .subgroup-dot-client {
          background: var(--mint);
          box-shadow: 0 0 12px rgba(213, 175, 145, 0.7);
        }
        .subgroup-dot-own {
          background: rgba(240, 243, 239, 0.65);
          box-shadow: 0 0 10px rgba(240, 243, 239, 0.3);
        }
        .subgroup-title {
          margin: 0;
          font-size: clamp(22px, 2.4vw, 30px);
          font-weight: 500;
          letter-spacing: -0.045em;
          color: var(--ink);
        }
        .subgroup-count {
          margin-left: 4px;
          padding: 2px 8px;
          border: 1px solid var(--line);
          border-radius: 999px;
          color: var(--muted);
          font: 10px ui-monospace, monospace;
          letter-spacing: 0.08em;
        }

        .project-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px 30px;
          align-items: start;
          perspective: 1400px;
        }
        .project-card {
          min-width: 0;
          will-change: transform;
        }
        .project-card:nth-child(2n) {
          margin-top: 82px;
        }
        .project-image-link {
          display: block;
          color: inherit;
          text-decoration: none;
        }
        .project-image-wrap {
          position: relative;
          display: grid;
          aspect-ratio: 1.55;
          overflow: hidden;
          border: 1px solid rgba(198, 228, 210, 0.14);
          border-radius: 4px;
          background: linear-gradient(135deg, #15231d, #0a100e);
          transition:
            border-color 0.4s ease,
            box-shadow 0.5s ease,
            transform 0.5s cubic-bezier(0.2, 0.7, 0.1, 1);
        }
        .project-card:hover .project-image-wrap {
          border-color: rgba(213, 175, 145, 0.4);
          box-shadow:
            0 24px 60px -28px rgba(213, 175, 145, 0.4),
            0 0 0 1px rgba(213, 175, 145, 0.15);
          transform: translateY(-3px);
        }
        .project-card-narrow .project-image-wrap {
          aspect-ratio: 1.23;
        }
        .project-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition:
            transform 0.9s cubic-bezier(0.2, 0.7, 0.1, 1),
            filter 0.5s ease;
          will-change: transform;
        }
        .project-image-link:hover .project-image {
          filter: brightness(1.08) saturate(1.06);
        }
        .project-number {
          position: absolute;
          top: 16px;
          left: 17px;
          color: rgba(240, 247, 241, 0.75);
          font: 10px ui-monospace, monospace;
          letter-spacing: 0.1em;
          z-index: 3;
          transition: color 0.3s ease, transform 0.4s ease;
        }
        .project-card:hover .project-number {
          color: var(--mint);
          transform: translateX(3px) rotate(-8deg);
        }
        .project-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 3;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.04em;
          backdrop-filter: blur(10px);
        }
        .project-badge-client {
          border: 1px solid rgba(213, 175, 145, 0.35);
          background: rgba(8, 13, 12, 0.78);
          color: var(--mint);
        }
        .project-badge-own {
          border: 1px solid rgba(240, 243, 239, 0.22);
          background: rgba(8, 13, 12, 0.78);
          color: #e1e8e3;
        }
        .project-open {
          position: absolute;
          right: 16px;
          bottom: 16px;
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          color: #152219;
          border-radius: 50%;
          background: var(--mint);
          opacity: 0;
          transform: translateY(6px) scale(0.9);
          transition:
            opacity 0.28s ease,
            transform 0.28s cubic-bezier(0.2, 0.7, 0.1, 1);
          z-index: 3;
        }
        .project-image-link:hover .project-open,
        .project-image-link:focus-visible .project-open {
          opacity: 1;
          transform: translateY(0) scale(1);
          box-shadow: 0 0 26px rgba(213, 175, 145, 0.35);
        }
        .project-image-wrap::before,
        .project-image-wrap::after {
          content: "";
          position: absolute;
          width: 22px;
          height: 22px;
          border: 1.5px solid var(--mint);
          opacity: 0;
          z-index: 2;
          pointer-events: none;
          transition:
            opacity 0.4s ease,
            transform 0.4s cubic-bezier(0.2, 0.7, 0.1, 1);
        }
        .project-image-wrap::before {
          top: 10px;
          left: 10px;
          border-right: none;
          border-bottom: none;
          transform: translate(-8px, -8px);
        }
        .project-image-wrap::after {
          bottom: 10px;
          right: 10px;
          border-left: none;
          border-top: none;
          transform: translate(8px, 8px);
        }
        .project-card:hover .project-image-wrap::before,
        .project-card:hover .project-image-wrap::after {
          opacity: 1;
          transform: translate(0, 0);
        }
        .project-details {
          display: flex;
          align-items: start;
          justify-content: space-between;
          gap: 20px;
          padding: 17px 1px 0;
        }
        .project-details h3 {
          margin-bottom: 7px;
          font-size: 18px;
          font-weight: 540;
          letter-spacing: -0.035em;
          transition: color 0.3s ease;
        }
        .project-card:hover .project-details h3 {
          color: var(--mint);
        }
        .project-details p {
          max-width: 420px;
          margin-bottom: 0;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.65;
        }
        .project-visit {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex: none;
          padding-top: 4px;
          color: #a5b1aa;
          font-size: 10px;
          transition: color 0.3s ease;
        }
        .project-card:hover .project-visit {
          color: var(--mint);
        }

        .empty-state {
          min-height: 300px;
          display: flex;
          align-items: center;
          gap: clamp(30px, 8vw, 100px);
          padding: 45px;
          border: 1px solid var(--line);
          background: linear-gradient(
            115deg,
            rgba(213, 175, 145, 0.055),
            rgba(213, 175, 145, 0.012) 55%,
            transparent
          );
        }
        .empty-state h3 {
          margin-bottom: 11px;
          font-size: 24px;
          font-weight: 500;
          letter-spacing: -0.05em;
        }
        .empty-state p {
          max-width: 450px;
          margin-bottom: 18px;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.7;
        }
        .empty-orbit {
          width: 120px;
          height: 120px;
          flex: none;
          display: grid;
          place-items: center;
          border: 1px solid rgba(213, 175, 145, 0.22);
          border-radius: 50%;
          box-shadow:
            0 0 0 17px rgba(213, 175, 145, 0.025),
            0 0 0 35px rgba(213, 175, 145, 0.018);
        }
        .empty-orbit span {
          width: 34px;
          height: 34px;
          border: 1px solid var(--mint);
          border-radius: 50%;
          box-shadow: 0 0 21px rgba(213, 175, 145, 0.2);
        }

        .contact-section {
          position: relative;
          padding: 0 0 86px;
        }
        .contact-panel {
          position: relative;
          min-height: 355px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          overflow: hidden;
          padding: clamp(32px, 6vw, 74px);
          border: 1px solid rgba(194, 238, 210, 0.18);
          background:
            radial-gradient(
              ellipse at 86% 30%,
              rgba(97, 170, 122, 0.22),
              transparent 40%
            ),
            linear-gradient(
              110deg,
              rgba(23, 43, 32, 0.94),
              rgba(13, 24, 18, 0.85)
            );
        }
        .contact-panel::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            115deg,
            transparent 35%,
            rgba(213, 175, 145, 0.08) 50%,
            transparent 65%
          );
          background-size: 220% 100%;
          background-position: 200% 0;
          animation: contact-shimmer 12s linear infinite;
          mix-blend-mode: overlay;
        }
        @keyframes contact-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .contact-orbit {
          position: absolute;
          right: 8%;
          top: -82%;
          width: 490px;
          height: 490px;
          border: 1px solid rgba(187, 241, 205, 0.12);
          border-radius: 50%;
          box-shadow:
            0 0 0 42px rgba(187, 241, 205, 0.025),
            0 0 0 90px rgba(187, 241, 205, 0.02);
        }
        .contact-ring-small {
          position: absolute;
          right: 21%;
          top: 20%;
          width: 110px;
          height: 110px;
          border: 1px dashed rgba(213, 175, 145, 0.18);
          border-radius: 50%;
          opacity: 0.7;
          pointer-events: none;
        }
        .contact-copy {
          position: relative;
          z-index: 1;
          max-width: 630px;
        }
        .contact-copy .eyebrow {
          margin-bottom: 20px;
        }
        .contact-copy h2 {
          max-width: 620px;
          font-size: clamp(36px, 5vw, 62px);
        }
        .contact-description {
          max-width: 490px;
          margin: 21px 0 0;
          color: #aab8ae;
          font-size: 13px;
          line-height: 1.7;
        }
        .button-light {
          position: relative;
          z-index: 2;
          flex: none;
          padding: 0 19px;
          color: #0c1710;
          background: var(--mint);
        }
        .button-light:hover {
          background: #c3ffdd;
        }
        .contact-actions {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 14px;
          align-items: stretch;
          flex: none;
        }
        .instagram-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 42px;
          padding: 0 18px;
          border: 1px solid rgba(213, 175, 145, 0.32);
          border-radius: 3px;
          color: var(--mint);
          text-decoration: none;
          font-size: 12px;
          font-weight: 550;
          letter-spacing: -0.01em;
          background: rgba(213, 175, 145, 0.04);
          transition:
            background-color 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }
        .instagram-cta:hover {
          background: rgba(213, 175, 145, 0.11);
          border-color: var(--mint);
          box-shadow: 0 12px 26px -14px rgba(213, 175, 145, 0.6);
        }
        .contact-mail {
          position: absolute;
          bottom: 23px;
          right: 27px;
          color: rgba(221, 239, 226, 0.48);
          font: 10px ui-monospace, monospace;
          z-index: 1;
        }

        .footer {
          min-height: 87px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          border-top: 1px solid var(--line);
          flex-wrap: wrap;
        }
        .footer-brand {
          position: relative;
        }
        .footer-brand-halo {
          position: absolute;
          left: -8px;
          top: 50%;
          transform: translateY(-50%);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.22),
            transparent 70%
          );
          opacity: 0.5;
          filter: blur(8px);
          pointer-events: none;
        }
        .footer-brand .brand-mark {
          width: 23px;
          height: 23px;
          position: relative;
          z-index: 1;
        }
        .footer-brand span {
          font-size: 12px;
          position: relative;
          z-index: 1;
        }
        .footer p {
          margin: 0;
          color: #7e8a84;
          font-size: 11px;
        }
        .footer-copy span {
          margin-left: 8px;
          color: #59655e;
        }
        .owner-link {
          color: #77847d;
          font-size: 10px;
        }
        .footer-instagram {
          color: var(--mint);
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr 0.78fr;
            min-height: 630px;
          }
          .hero-art {
            min-height: 390px;
          }
          .contact-panel {
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
          }
          .contact-actions {
            align-items: stretch;
            width: 100%;
            max-width: 320px;
          }
          .contact-mail {
            bottom: 20px;
            left: clamp(32px, 6vw, 74px);
            right: auto;
          }
          .contact-ring-small {
            right: 9%;
          }
        }

        @media (hover: none) and (pointer: coarse) {
          .project-open {
            opacity: 1;
            transform: none;
          }
        }

        @media (max-width: 680px) {
          .studio {
            padding: 0 22px;
          }
          .topbar {
            height: 70px;
          }
          .navigation {
            gap: 12px;
          }
          .navigation a {
            font-size: 11px;
          }
          .nav-instagram-handle {
            display: none;
          }
          .nav-instagram {
            padding: 6px 9px;
          }
          .hero {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            min-height: auto;
            padding: 81px 0 72px;
          }
          .hero-copy {
            padding-bottom: 0;
          }
          .hero-title {
            max-width: 540px;
            margin-bottom: 22px;
            font-size: clamp(53px, 14vw, 82px);
          }
          .hero-subtitle {
            max-width: 540px;
            font-size: 14px;
          }
          .hero-glow {
            width: 300px;
            height: 300px;
            top: 15%;
            left: -20%;
          }
          .hero-art {
            min-height: 340px;
            margin: 10px -9px 0;
          }
          .art-core {
            width: min(62vw, 260px);
          }
          .orbit-a { width: 104%; }
          .orbit-b { width: 100%; }
          .orbit-c { width: 76%; }
          .scroll-cue {
            bottom: 22px;
          }
          .section-number {
            display: none;
          }
          .work-section {
            padding: 82px 0 86px;
          }
          .section-heading {
            display: block;
            margin-bottom: 36px;
          }
          .split-h2,
          .section-heading h2 {
            font-size: clamp(40px, 10vw, 56px);
          }
          .section-description {
            margin-top: 18px;
            font-size: 12px;
          }
          .work-categories {
            gap: 64px;
          }
          .work-subgroup-divided {
            padding-top: 52px;
          }
          .project-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }
          .project-card:nth-child(2n) {
            margin-top: 0;
          }
          .project-card-narrow .project-image-wrap,
          .project-image-wrap {
            aspect-ratio: 1.3;
          }
          .project-details h3 {
            font-size: 17px;
          }
          .project-details p {
            font-size: 11px;
          }
          .project-visit {
            font-size: 9px;
          }
          .project-card:hover .project-image-wrap {
            transform: none;
          }
          .empty-state {
            min-height: 0;
            align-items: flex-start;
            flex-direction: column;
            gap: 35px;
            padding: 32px 25px;
          }
          .empty-orbit {
            width: 83px;
            height: 83px;
          }
          .empty-orbit span {
            width: 26px;
            height: 26px;
          }
          .contact-section {
            padding-bottom: 58px;
          }
          .contact-panel {
            min-height: 370px;
            padding: 35px 25px 62px;
          }
          .contact-copy h2,
          .contact-split {
            font-size: clamp(38px, 10vw, 52px);
          }
          .contact-description {
            font-size: 12px;
          }
          .contact-mail {
            left: 25px;
            bottom: 20px;
            font-size: 9px;
          }
          .contact-orbit {
            right: -55%;
            top: -50%;
            width: 360px;
            height: 360px;
          }
          .contact-ring-small {
            right: 10%;
            top: 12%;
            width: 75px;
            height: 75px;
          }
          .footer {
            min-height: 115px;
            flex-wrap: wrap;
            justify-content: space-between;
            padding: 21px 0;
          }
          .footer p {
            order: 3;
            width: 100%;
            font-size: 10px;
          }
          .footer-copy span {
            display: block;
            margin: 5px 0 0;
          }
        }

        @media (max-width: 390px) {
          .studio {
            padding: 0 17px;
          }
          .brand {
            gap: 7px;
          }
          .brand span {
            font-size: 12px;
          }
          .brand-mark {
            width: 24px;
            height: 24px;
          }
          .navigation {
            gap: 8px;
          }
          .navigation a {
            font-size: 10px;
          }
          .hero-actions {
            align-items: flex-start;
            flex-direction: column;
            gap: 19px;
          }
          .hero-art {
            min-height: 290px;
          }
          .project-details {
            flex-direction: column;
          }
          .project-visit {
            padding-top: 0;
          }
          .contact-panel {
            padding-left: 22px;
            padding-right: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .studio *,
          .studio *::before,
          .studio *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        /* HematiteLabs: quiet metallic surfaces with mobile-first GPU budget. */
        .studio { background: radial-gradient(ellipse at 73% 9%, rgba(87, 65, 98, .26), transparent 36%), radial-gradient(ellipse at 10% 52%, rgba(60, 69, 98, .17), transparent 42%), #090a11; }
        .hero-title { font-weight: 610; max-width: 780px; color: #f2eef2; }
        .hero-art { transform-style: preserve-3d; }
        .art-core.ore-core { overflow: hidden; border-radius: 50%; width: clamp(186px, 21vw, 292px); transform: rotateX(8deg) rotateY(-10deg); border: 0; background: conic-gradient(from 115deg, #15141e, #484450, #a79590, #333541, #11141f, #6c6270, #15141e); box-shadow: inset 0 0 60px rgba(12,9,19,.6), 18px 22px 58px rgba(0,0,0,.55), 0 0 100px rgba(162,132,145,.08); backdrop-filter: none; animation: ore-breathe 9s ease-in-out infinite; }
        .ore-core::before { inset: 9%; border-radius: 50%; border-color: rgba(255,255,255,.1); }
        .ore-core-shine { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(130deg, rgba(255,255,255,.2), transparent 35%, rgba(255,255,255,.03) 55%, transparent); pointer-events:none; }
        .hero-logo { display: block; width: 88%; height: 88%; margin: auto; border-radius: 50%; object-fit: cover; clip-path: circle(50% at center); filter: drop-shadow(0 8px 15px rgba(0,0,0,.42)); }
        .orbit { will-change: auto; transform: rotate(-22deg); }
        .orbit-a { animation: ore-orbit 42s linear infinite; }
        .orbit-b { animation: ore-orbit-reverse 64s linear infinite; }
        .orbit-c { animation: ore-orbit 82s linear infinite; }
        .ore-fragment { position: absolute; width: 33%; max-width: 140px; z-index: 2; pointer-events: none; filter: drop-shadow(12px 18px 19px rgba(0,0,0,.44)); }
        .ore-fragment svg { width: 100%; height: auto; display: block; }
        .ore-fragment-left { top: 10%; left: 6%; transform: rotate(-22deg) rotateY(24deg) scale(.68); animation: ore-float-one 10s ease-in-out infinite; }
        .ore-fragment-right { bottom: 8%; right: 5%; transform: rotate(19deg) rotateY(-20deg) scale(.62); animation: ore-float-two 12s ease-in-out infinite; }
        .project-image { transition: transform .55s ease; }
        .project-card:hover .project-image { transform: scale(1.04); }
        .social-section { position: relative; padding: 28px 0 100px; }
        .social-intro { max-width: 720px; margin-bottom: 30px; }
        .social-intro h2 { font-size: clamp(32px, 4.2vw, 56px); letter-spacing: -.065em; line-height: 1.05; margin: 12px 0; font-weight: 570; }
        .social-intro > p:last-child { max-width: 580px; color: #a7a3b4; font-size: 14px; line-height: 1.8; }
        .social-grid { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 12px; }
        .social-card { min-width: 0; border: 1px solid rgba(226,204,196,.14); border-radius: 18px; background: linear-gradient(155deg, rgba(255,255,255,.065), rgba(255,255,255,.018)); text-decoration: none; color: #f1eaf0; padding: 18px 15px; display: flex; flex-direction: column; gap: 21px; transition: transform .2s ease, border-color .2s ease, background-color .2s ease; }
        .social-card:hover,.social-card:focus-visible { transform: translateY(-3px); border-color: rgba(218,176,144,.6); outline-offset: 3px; }
        .social-card-icon { color:#d5af91; }
        .social-card-copy { display:flex; flex-direction:column; gap:5px; min-width:0; }
        .social-card-copy strong { font-size:13px; }
        .social-card-copy small { font-size:10px; color:#aeaaba; overflow-wrap:anywhere; }
        .social-card > svg { margin-left:auto; color: #b6a3a0; }
        .social-x-icon { font-size:22px; line-height: 1; }
        @keyframes ore-breathe { 0%,100% { transform: rotateX(8deg) rotateY(-10deg) translateY(0); } 50% { transform: rotateX(6deg) rotateY(-3deg) translateY(-8px); } }
        @keyframes ore-orbit { to { transform: rotate(338deg); } }
        @keyframes ore-orbit-reverse { to { transform: rotate(-382deg); } }
        @keyframes ore-float-one { 50% { transform: rotate(-15deg) rotateY(13deg) translateY(-10px) scale(.68); } }
        @keyframes ore-float-two { 50% { transform: rotate(13deg) rotateY(-10deg) translateY(8px) scale(.62); } }
        @media (max-width: 1100px) { .social-grid {grid-template-columns: repeat(3,minmax(0,1fr));} }
        @media (max-width: 650px) { .social-grid {grid-template-columns: repeat(2,minmax(0,1fr));} .social-section {padding-bottom:60px;} .social-card {padding:15px; gap:15px;}  .ore-core,.ore-fragment { animation: none !important; } }
        @media (prefers-reduced-motion: reduce) { .ore-core,.orbit,.ore-fragment,.metal-thread,.ore-sculpture-body { animation: none !important; } }

        /* Lightweight animated metal filaments surrounding the hero mark. */
        .metal-threads {
          position: absolute;
          inset: -18px -14%;
          z-index: 1;
          display: grid;
          place-items: center;
          pointer-events: none;
          perspective: 800px;
          transform-style: preserve-3d;
        }
        .metal-thread {
          position: absolute;
          width: min(114%, 560px);
          aspect-ratio: 1;
          transform-origin: center;
          backface-visibility: visible;
        }
        .metal-thread svg { display: block; width: 100%; height: 100%; }
        .metal-thread-front { animation: hematite-thread-front 23s linear infinite; }
        .metal-thread-middle { animation: hematite-thread-middle 34s linear infinite reverse; }
        .metal-thread-back { animation: hematite-thread-back 45s linear infinite; opacity: .72; }
        .hero-art > .orbit { opacity: .48; }

        /* Faceted 3D hematite fragments recur across the portfolio. */
        .ore-sculpture {
          position: absolute;
          pointer-events: none;
          z-index: 0;
          perspective: 800px;
          filter: drop-shadow(12px 18px 16px rgba(0, 0, 0, .34));
        }
        .ore-sculpture-body {
          width: 100%; height: 100%;
          transform-style: preserve-3d;
          animation: hematite-facet-float 17s ease-in-out infinite;
          transform-origin: center;
        }
        .ore-sculpture svg { display: block; width: 100%; height: 100%; }
        .ore-sculpture-work-left { width: 108px; height: 124px; top: 78px; left: -78px; opacity: .62; }
        .ore-sculpture-work-right { width: 94px; height: 108px; right: -58px; bottom: 76px; opacity: .57; }
        .ore-sculpture-work-right .ore-sculpture-body { animation-delay: -8s; }
        .ore-sculpture-contact { width: 128px; height: 146px; right: 8%; top: 12%; opacity: .33; }
        .ore-sculpture-contact .ore-sculpture-body { animation-delay: -4s; }
        .ore-sculpture-social-left { width: 78px; height: 94px; left: -58px; top: 12px; opacity: .6; }
        .ore-sculpture-social-left .ore-sculpture-body { animation-delay: -10s; }
        .ore-sculpture-social-right { width: 102px; height: 116px; right: -65px; bottom: 54px; opacity: .54; }
        .ore-sculpture-social-right .ore-sculpture-body { animation-delay: -5s; }
        .section-heading, .work-categories, .empty-state, .social-intro, .social-grid { position: relative; z-index: 1; }

        @keyframes hematite-thread-front {
          from { transform: rotateX(61deg) rotateY(-16deg) rotateZ(-21deg); }
          to { transform: rotateX(61deg) rotateY(-16deg) rotateZ(339deg); }
        }
        @keyframes hematite-thread-middle {
          from { transform: rotateX(71deg) rotateY(25deg) rotateZ(50deg); }
          to { transform: rotateX(71deg) rotateY(25deg) rotateZ(410deg); }
        }
        @keyframes hematite-thread-back {
          from { transform: rotateX(48deg) rotateY(41deg) rotateZ(120deg); }
          to { transform: rotateX(48deg) rotateY(41deg) rotateZ(480deg); }
        }
        @keyframes hematite-facet-float {
          0%, 100% { transform: rotateX(-18deg) rotateY(-23deg) rotateZ(-12deg) translateY(0); }
          50% { transform: rotateX(17deg) rotateY(21deg) rotateZ(8deg) translateY(-9px); }
        }

        @media (max-width: 680px) {
          .metal-threads { inset: 0 -10%; }
          .metal-thread { width: min(122%, 430px); }
          .metal-thread-front { animation-duration: 37s; }
          .metal-thread-middle { animation-duration: 48s; }
          .metal-thread-back { display: none; }
          .hero-art > .orbit { animation-duration: 68s; }
          .ore-sculpture-work-right, .ore-sculpture-social-left, .ore-sculpture-contact { display: none; }
          .ore-sculpture-work-left { top: 26px; left: -32px; width: 61px; height: 74px; opacity: .46; }
          .ore-sculpture-social-right { right: -22px; bottom: 18px; width: 66px; height: 76px; opacity: .4; }
          .ore-sculpture-body { animation-duration: 26s; }
          .footer {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            justify-content: start;
            justify-items: start;
            align-items: center;
            column-gap: 10px;
            row-gap: 9px;
            padding: 18px 0;
          }
          .footer .footer-brand {
            grid-column: 1 / -1;
            justify-self: start;
            align-self: start;
            gap: 6px;
            margin-left: 2px;
            margin-right: auto;
            padding-inline: 0;
            text-align: left;
            direction: ltr;
            transform: none !important;
          }
          .footer .footer-copy { grid-column: 1 / -1; order: 0; width: 100%; }
          .footer .footer-instagram { justify-self: start; }
          .footer .owner-link:not(.footer-instagram) { justify-self: end; }
        }
        @media (prefers-reduced-motion: reduce) {
          .metal-thread, .ore-sculpture-body, .hero-art > .orbit { animation: none !important; }
        }

      `}</style>
    </main>
  );
}
