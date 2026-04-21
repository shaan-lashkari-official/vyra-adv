"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
  transition: { duration: 0.6 },
};

export default function Team() {
  return (
    <section id="team" className="py-24 md:py-32 px-6 bg-vyra-surface/50">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-gradient-to-r from-vyra-red to-transparent" />
            <h2 className="text-xs font-mono text-vyra-red uppercase tracking-[0.3em]">
              The Team
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        {/* Team photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[2.2/1] rounded-lg overflow-hidden border border-vyra-border mb-12"
        >
          <Image
            src="/images/team-banner.jpg"
            alt="Team VYRA at Robofest Gujarat 5.0 Grand Finale"
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vyra-bg via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xs font-mono text-vyra-muted">
              Robofest Gujarat 5.0 Grand Finale — Gujarat Science City,
              Ahmedabad, March 2026
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Shaan */}
          <motion.div
            {...fadeUp}
            className="p-8 border border-vyra-border rounded-lg bg-vyra-bg group hover:border-vyra-red/20 transition-colors"
          >
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-vyra-heading">
                Shaan Lashkari
              </h3>
              <span className="text-xs px-2 py-0.5 bg-vyra-red/10 text-vyra-red rounded font-mono">
                15
              </span>
            </div>
            <p className="text-vyra-red font-mono text-sm">
              Lead Engineer & Software Architect
            </p>
            <p className="text-vyra-muted text-xs mt-1">
              10th Grade, Jamnabai Narsee School, GIFT City
            </p>
            <p className="mt-5 text-vyra-text text-sm leading-relaxed">
              Designed the entire software architecture — 1,383 lines of
              event-driven Python across 7 concurrent threads. Built the
              computer vision pipeline, trained the YOLO model, designed the
              3D-printed chassis through 33 iterations in Fusion 360. Founder of
              VagoPlex.
            </p>
            <div className="mt-5 flex gap-4">
              <a
                href="https://linkedin.com/in/shaan-lashkari-0a87631a4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-vyra-muted hover:text-vyra-red transition-colors font-mono"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/shaan-lashkari-official"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-vyra-muted hover:text-vyra-red transition-colors font-mono"
              >
                GitHub ↗
              </a>
              <a
                href="https://instagram.com/shaanlashkari"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-vyra-muted hover:text-vyra-red transition-colors font-mono"
              >
                Instagram ↗
              </a>
            </div>
          </motion.div>

          {/* Dharav */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="p-8 border border-vyra-border rounded-lg bg-vyra-bg group hover:border-vyra-red/20 transition-colors"
          >
            <h3 className="text-xl font-bold text-vyra-heading">
              Dharav Patel
            </h3>
            <p className="text-vyra-red font-mono text-sm">
              Co-Engineer & Hardware Lead
            </p>
            <p className="text-vyra-muted text-xs mt-1">
              Jamnabai Narsee School, GIFT City
            </p>
            <p className="mt-5 text-vyra-text text-sm leading-relaxed">
              Handled all wiring, soldering, mechanical assembly, and hardware
              debugging. Took a Rapido to Shaan&apos;s home every morning for 8
              months. The most reliable, calm, steady-handed teammate. When
              circuits burned or wires failed at 2 AM, Dharav picked up the
              multimeter and fixed it without panic.
            </p>
            <p className="mt-4 text-vyra-red/80 text-sm italic border-l-2 border-vyra-red/30 pl-4">
              &quot;VYRA would not exist without him.&quot;
            </p>
          </motion.div>
        </div>

        {/* Support crew */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 p-6 border border-vyra-border/50 rounded-lg"
        >
          <div className="grid sm:grid-cols-3 gap-6 text-sm">
            <div>
              <span className="text-vyra-muted text-xs font-mono uppercase tracking-wider">
                Team Member
              </span>
              <p className="text-vyra-heading mt-1">Avyaan Prakhar</p>
            </div>
            <div>
              <span className="text-vyra-muted text-xs font-mono uppercase tracking-wider">
                Mentor
              </span>
              <p className="text-vyra-heading mt-1">Mr. Monal Devendra</p>
              <p className="text-xs text-vyra-muted mt-0.5">
                Could not attend finals due to medical reasons
              </p>
            </div>
            <div>
              <span className="text-vyra-muted text-xs font-mono uppercase tracking-wider">
                Support at Finals
              </span>
              <p className="text-vyra-heading mt-1">Anoop Ma&apos;am</p>
              <p className="text-xs text-vyra-muted mt-0.5">
                IT Teacher — moral support & logistics
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
