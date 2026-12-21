"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { siteConfig } from "@/lib/data";
import { SparkleIcon } from "./Icons";
import { Collab } from "./ScrollFx";

const roles = [
  "CS Undergraduate",
  "Data Scientist",
  "ML Engineer",
  "Deep Learning Enthusiast",
  "Computer Vision Explorer",
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  useEffect(() => {
    const role = roles[roleIndex];
    let timeout: number;

    if (deleting) {
      if (characterCount > 0) {
        timeout = window.setTimeout(
          () => setCharacterCount((count) => count - 1),
          45,
        );
      } else {
        timeout = window.setTimeout(() => {
          setDeleting(false);
          setRoleIndex((index) => (index + 1) % roles.length);
        }, 250);
      }
    } else if (characterCount < role.length) {
      timeout = window.setTimeout(
        () => setCharacterCount((count) => count + 1),
        90,
      );
    } else {
      timeout = window.setTimeout(() => setDeleting(true), 1500);
    }

    return () => window.clearTimeout(timeout);
  }, [characterCount, deleting, roleIndex]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pt-18 md:px-10 md:pt-22"
    >
      <motion.div style={{ y, opacity }}>
        {/* giant condensed headline spanning the full width */}
        <Collab trigger="mount" delay={1.8}>
          <h1 className="display cursor-pointer text-center text-[11vw] leading-[0.95] transition-colors duration-300 hover:text-accent sm:text-[10vw] md:text-[8vw]">
            Muhammad Hammad
          </h1>
        </Collab>

        <Collab trigger="mount" delay={2}>
          <div className="mt-5 text-center">
            <p className="mt-2 text-lg text-foreground md:text-xl">
              <span aria-hidden="true" className="pixel-role text-[#d8cfc0]">
                {roles[roleIndex].slice(0, characterCount)}
              </span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[1em] w-0.5 animate-pulse bg-accent align-middle"
              />
              <span className="sr-only">{roles[roleIndex]}</span>
            </p>
          </div>
        </Collab>

        <div className="relative mx-auto mt-8 grid max-w-6xl grid-cols-1 items-center gap-10 md:mt-0 md:grid-cols-[1fr_auto_1fr]">
          {/* left — small uppercase tagline */}
          <Collab
            trigger="mount"
            delay={2.2}
            className="order-2 max-w-[240px] max-md:mx-auto md:order-1 md:justify-self-start"
          >
          <p className="text-[11px] font-semibold uppercase leading-[1.9] tracking-[0.18em] text-foreground/80 max-md:text-center">
            {siteConfig.tagline}{" "}
            <SparkleIcon className="inline-block h-auto w-[1.1em] align-[-0.2em]" />
          </p>
          </Collab>

          {/* center — avatar with gradient glow, floating like the 3D head */}
          <Collab
            trigger="mount"
            delay={2.0}
            className="order-1 justify-self-center md:order-2"
          >
          <motion.div style={{ y: avatarY }}>
            <div
              className="floaty relative"
              style={{ "--float-dur": "7s" } as React.CSSProperties}
            >
              <Image
                src={siteConfig.avatar}
                alt="Muhammad Hammad"
                width={512}
                height={512}
                priority
                quality={95}
                className="h-[34.5vw] w-[30vw] max-w-[195px] rounded-[1.75rem] border border-white/10 object-cover object-[center_30%] shadow-2xl md:h-[22.5vw] md:w-[16.5vw] md:max-w-[225px] lg:h-[17vw] lg:max-h-[232px] lg:w-[12.5vw] lg:max-w-[170px]"
                style={{
                  transform: "translateY(14px) rotate(2deg)",
                  filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.35))",
                  boxShadow:
                    "0 0 0 1px rgba(231,173,112,0.48), 0 0 18px rgba(231,173,112,0.42), 0 0 42px rgba(199,122,85,0.24)",
                }}
              />
            </div>
          </motion.div>
          </Collab>

          {/* right — Download CV */}
          <Collab
            trigger="mount"
            delay={2.4}
            className="order-3 max-md:mx-auto md:justify-self-end"
          >
            <a
              href={siteConfig.resume}
              download="Muhammad-Hammad-Resume.pdf"
              className="grad-pill inline-block rounded-full px-9 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white"
            >
              Download CV
            </a>
          </Collab>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.6, duration: 0.8 }}
          className="label mt-8 text-center"
        >
          {siteConfig.role} — Open to opportunities · scroll ↓
        </motion.p>
      </motion.div>
    </section>
  );
}
