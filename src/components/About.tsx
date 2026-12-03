"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import InterestsGrid from "@/components/InterestsGrid";
import SkillsGraph from "@/components/SkillsGraph";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id="about"
      className="py-28 md:py-36"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="px-6 md:px-16 max-w-6xl mx-auto">
        {/* Section number */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display text-[7rem] md:text-[9rem] font-light leading-none text-[#ede4d4] mb-4 select-none pointer-events-none"
          aria-hidden="true"
        >
          01
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="font-body text-sm tracking-[0.25em] uppercase text-[#9e8468] font-medium mb-12 relative"
        >
          About
        </motion.p>

        {/* Bio copy */}
        <div className="max-w-2xl mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-light text-[#2a2118] leading-tight mb-8"
          >
            Everyone gets <span className="italic text-[#9e8468]">the same answer.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.20 }}
            className="font-body font-light text-[#6b5744] leading-relaxed text-base mb-5"
          >
            Ask a voice assistant something in a rushed voice, then in a calm one, and it answers both the same way. People never do. We notice who we&apos;re talking to and adjust without thinking about it.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-body font-light text-[#6b5744] leading-relaxed text-base mb-5"
          >
            I&apos;ve always been drawn to the place where technology meets how people feel. During my undergrad, my research was in AI music composition: a system that writes music to evoke a chosen emotion, drawing on the Rasa theory of Indian classical aesthetics. At Carnegie Mellon, I&apos;m helping build Molly, a voice agent that responds to who is speaking, not just what they say. At two hackathons, I built tools for restaurant owners trying to see what they really earn, and for organizers turning a room of strangers into fair teams.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.30 }}
            className="font-body font-light text-[#6b5744] leading-relaxed text-base mb-5"
          >
            Before CMU, I spent 18 months at insightsoftware building finance software that 120+ companies rely on. That taught me the other half: once people depend on something, it has to just work.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-body font-light text-[#6b5744] leading-relaxed text-base mb-5"
          >
            Long before code, I learned what it takes to get something right. I&apos;ve danced Kuchipudi since childhood, including a Guinness World Record performance on the rim of a brass plate. I fenced foil at the junior nationals and played softball at the national Federation Cup. Both taught me the same thing: you put in the hours nobody sees, and it shows when it counts.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.40 }}
            className="font-body font-light text-[#6b5744] leading-relaxed text-base mb-5"
          >
            I love teaching and community, too. At CMU, I&apos;m a teaching assistant for Introduction to Deep Learning and the finance representative on the Graduate Student Assembly, and I&apos;m building a curriculum for Girls Who Code. The rest of my week goes to the Heinz AI Club, the fencing club and the dance club, which I made this semester.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="font-body font-light text-[#6b5744] leading-relaxed text-base"
          >
            Now I&apos;m doing my Master&apos;s in Information Systems at Carnegie Mellon and looking for software and ML engineering internships for summer 2027.
          </motion.p>
        </div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="border-t border-[#ddd0bc]/60 pt-14 mb-24"
          id="skills"
        >
          <p className="font-body text-sm tracking-[0.25em] uppercase text-[#9e8468] font-medium mb-8">
            Skills
          </p>
          <SkillsGraph />
        </motion.div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-[#ddd0bc]/60 pt-14"
        >
          <p className="font-body text-sm tracking-[0.25em] uppercase text-[#9e8468] font-medium mb-8">
            Outside the terminal
          </p>
          <InterestsGrid />
        </motion.div>
      </div>
    </motion.section>
  );
}
