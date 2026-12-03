"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/app/home.module.css";

const services = [
  {
    number: "01",
    title: "Security & Access",
    description:
      "Protect people, premises and assets with integrated surveillance and access management.",
    systems: [
      "CCTV surveillance",
      "Access control",
      "Biometric systems",
    ],
    image: "/images/home/security.jpg",
    alt: "Commercial surveillance equipment",
    href: "/solutions/security-access",
  },
  {
    number: "02",
    title: "Communication",
    description:
      "Connect teams and facilities through reliable enterprise communication infrastructure.",
    systems: [
      "EPABX and IP telephony",
      "Intercom systems",
      "Public address systems",
    ],
    image: "/images/home/communication.jpg",
    alt: "Enterprise telephone equipment",
    href: "/solutions/communication",
  },
  {
    number: "03",
    title: "Audio Visual",
    description:
      "Create productive meeting, presentation and collaboration environments.",
    systems: [
      "Conference room AV",
      "Presentation systems",
      "Video conferencing",
    ],
    image: "/images/home/audiovisual.jpg",
    alt: "Professional corporate meeting room",
    href: "/solutions/audio-visual",
  },
  {
    number: "04",
    title: "Networking & Data",
    description:
      "Build dependable network infrastructure around the operational needs of your facility.",
    systems: [
      "Structured cabling",
      "Enterprise networking",
      "Fiber optic infrastructure",
    ],
    image: "/images/home/networking.jpg",
    alt: "Network and server infrastructure",
    href: "/solutions/networking-data",
  },
  {
    number: "05",
    title: "Automation & Safety",
    description:
      "Integrate intelligent building systems with essential fire detection and safety infrastructure.",
    systems: [
      "Fire detection",
      "Building automation",
      "Integrated safety systems",
    ],
    image: "/images/home/automation.jpg",
    alt: "Building fire alarm equipment",
    href: "/solutions/automation-safety",
  },
];

export function EngineeringHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .fromTo(
            "[data-hero-image]",
            { scale: 1.035 },
            { scale: 1, duration: 1.6 },
            0
          )
          .fromTo(
            "[data-hero-copy]",
            { y: 16, opacity: 0.7 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.09,
              clearProps: "transform,opacity",
            },
            0.12
          )
          .fromTo(
            "[data-hero-line]",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              transformOrigin: "left center",
            },
            0.35
          );
      }, root);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={root}
      className={styles.hero}
      aria-labelledby="ki-home-title"
    >
      <div className={styles.heroMedia}>
        <div
          className={styles.heroImage}
          data-hero-image
        >
          <Image
            src="/images/home/engineering-hero.jpg"
            alt="Engineer working on network infrastructure"
            fill
            preload
            sizes="100vw"
            className={styles.cover}
          />
        </div>
      </div>

      <div
        className={styles.heroShade}
        aria-hidden="true"
      />

      <div className={styles.heroInner}>
        <div className={styles.heroContent}>
          <p className={styles.heroKicker} data-hero-copy>
            <span className={styles.orangeMark} />
            Krishna Infosys · Established 2001
          </p>

          <h1
            id="ki-home-title"
            className={styles.heroTitle}
            data-hero-copy
          >
            Engineering
            <br />
            connected
            <br />
            infrastructure
          </h1>

          <div
            className={styles.heroLine}
            data-hero-line
            aria-hidden="true"
          />

          <p className={styles.heroDescription} data-hero-copy>
            Integrated security, communication, networking,
            audio visual and intelligent building systems
            for commercial and industrial environments.
          </p>

          <div className={styles.heroActions} data-hero-copy>
            <Link
              href="/contact"
              className={styles.primaryButton}
            >
              Discuss your project
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </Link>

            <Link
              href="/solutions"
              className={styles.heroSecondary}
            >
              Explore our expertise
              <ArrowRight size={18} strokeWidth={1.6} />
            </Link>
          </div>
        </div>

        <div className={styles.heroReference}>
          <span>KI / Infrastructure</span>
          <span>Engineering · Integration · Support</span>
        </div>
      </div>

      <div className={styles.heroBottom}>
        <div>
          <span className={styles.referenceNumber}>01</span>
          <span>System design</span>
        </div>

        <div>
          <span className={styles.referenceNumber}>02</span>
          <span>Project execution</span>
        </div>

        <div>
          <span className={styles.referenceNumber}>03</span>
          <span>Lifecycle support</span>
        </div>

        <a
          href="#our-expertise"
          className={styles.scrollLink}
        >
          Explore
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

export function SolutionsExplorer() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  const service = services[active];

  return (
    <section
      id="our-expertise"
      className={`${styles.section} ${styles.explorerSection}`}
      aria-labelledby="expertise-heading"
    >
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <div>
            <p className={styles.eyebrow}>
              01 / Our expertise
            </p>

            <h2 id="expertise-heading" className={styles.heading}>
              Five disciplines.
              <br />
              One engineering partner.
            </h2>
          </div>

          <p className={styles.introText}>
            Explore our integrated capabilities, from
            individual technology systems to complete
            infrastructure projects.
          </p>
        </div>

        <div className={styles.explorer}>
          <div className={styles.serviceNavigation}>
            <p className={styles.navigationCaption}>
              Select a solution
            </p>

            {services.map((item, index) => (
              <button
                key={item.number}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`${styles.serviceButton} ${
                  active === index ? styles.serviceActive : ""
                }`}
              >
                <span className={styles.serviceNumber}>
                  {item.number}
                </span>

                <span>{item.title}</span>

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            ))}

            <Link
              href="/solutions"
              className={styles.allSolutions}
            >
              View all solutions
              <ArrowRight size={18} strokeWidth={1.5} />
            </Link>
          </div>

          <div className={styles.serviceStage}>
            <div className={styles.servicePhotography}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={service.image}
                  className={styles.servicePhotograph}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                  }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 65vw"
                    className={styles.cover}
                  />
                </motion.div>
              </AnimatePresence>

              <span className={styles.photoReference}>
                Domain {service.number} / 05
              </span>
            </div>

            <div
              className={styles.serviceDetail}
              aria-live="polite"
            >
              <motion.div
                key={service.number}
                initial={{
                  opacity: reducedMotion ? 1 : 0.6,
                  y: reducedMotion ? 0 : 6,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.28,
                }}
              >
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul className={styles.serviceSystems}>
                  {service.systems.map((system) => (
                    <li key={system}>{system}</li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className={styles.textLink}
                >
                  Explore this solution
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeScrollMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const elements = gsap.utils.toArray<HTMLElement>(
        "[data-ki-reveal]"
      );

      const animations = elements.map((element) =>
        gsap.fromTo(
          element,
          { y: 20, opacity: 0.8 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        )
      );

      return () => {
        animations.forEach((animation) => {
          animation.scrollTrigger?.kill();
          animation.revert();
        });
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
