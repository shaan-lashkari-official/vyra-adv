"use client";

import { motion } from "framer-motion";

const events = [
  {
    date: "August 2025",
    title: "Project Begins",
    desc: "Initial concept, research, component selection. Two teenagers decide to build an autonomous driving robot from scratch.",
    type: "start" as const,
  },
  {
    date: "Aug – Dec 2025",
    title: "The Grind Begins",
    desc: "Hardware build, chassis design iterations, motor testing, camera experiments, IR sensor calibration. Dharav arrives by Rapido every morning. 12-16 hour days, weekends and holidays sacrificed.",
    type: "work" as const,
  },
  {
    date: "Jan – Feb 2026",
    title: "Software Takes Shape",
    desc: "CV pipeline development, traffic light model training on Google Colab, event-driven architecture design. Testing in Shaan's bedroom with a proof-of-concept track.",
    type: "work" as const,
  },
  {
    date: "25 Feb 2026",
    title: "3D Printing Complete",
    desc: "464.78g of Apple Red PETG, ~17 hours of printing, 10 parts. The 33rd and final chassis iteration. Every millimeter accounts for battery, motor, sensor, and cable paths.",
    type: "milestone" as const,
  },
  {
    date: "1 – 5 Mar 2026",
    title: "Components Arrive",
    desc: "Raspberry Pi 5, active cooler, ultrasonic sensors, L298N drivers, HDMI adapters. Total documented cost: ₹18,412.57.",
    type: "work" as const,
  },
  {
    date: "13 Mar 2026",
    title: "THE BREAKTHROUGH",
    desc: "Everything worked together for the first time — lane following, obstacle avoidance, traffic detection, QR scanning, reverse parking. All systems integrated. No celebration. Mindset: test more, find improvements.",
    type: "breakthrough" as const,
  },
  {
    date: "21 Mar 2026",
    title: "Testing Day at Science City",
    desc: "Arrived at Gujarat Science City, Ahmedabad. Robot fully working with custom traffic light and QR codes. Told custom props would be allowed.",
    type: "milestone" as const,
  },
  {
    date: "22 Mar 2026",
    title: "Competition Day",
    desc: "Jury changed prop rules — custom traffic lights and QR codes NOT allowed. Trained ML models became useless. Soldering iron exploded in Shaan's hand. Loose breadboard jumpers caused motor failures. Team adapted. Lane following and obstacle avoidance held.",
    type: "competition" as const,
  },
  {
    date: "23 Mar 2026",
    title: "3rd Place — ₹2,00,000",
    desc: "Results announced. All three winners were school teams. Not a single polytechnic or university team made the podium. Two teenagers from 9th-10th grade beat diploma and engineering students.",
    type: "win" as const,
  },
];

function getTypeStyles(type: string) {
  switch (type) {
    case "breakthrough":
      return "border-vyra-red bg-vyra-red/5";
    case "competition":
      return "border-orange-500/40 bg-orange-500/5";
    case "win":
      return "border-vyra-red bg-vyra-red/10";
    case "milestone":
      return "border-vyra-border bg-vyra-surface/50";
    case "start":
      return "border-vyra-border bg-vyra-surface/50";
    default:
      return "border-vyra-border/50 bg-transparent";
  }
}

function getDotStyles(type: string) {
  switch (type) {
    case "breakthrough":
    case "win":
      return "bg-vyra-red shadow-[0_0_8px_rgba(178,34,34,0.5)]";
    case "competition":
      return "bg-orange-500";
    case "milestone":
      return "bg-vyra-heading";
    default:
      return "bg-vyra-muted";
  }
}

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-vyra-red to-transparent" />
            <h2 className="text-xs font-mono text-vyra-red uppercase tracking-[0.3em]">
              The Journey
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
          <p className="text-center text-vyra-muted text-sm mb-16">
            8 months. 12–16 hour days. Weekends and holidays sacrificed.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-vyra-red/50 via-vyra-border to-vyra-red/50" />

          <div className="space-y-8">
            {events.map((event, i) => (
              <motion.div
                key={event.date}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.05 * i }}
                className={`relative pl-12 md:pl-0 ${
                  i % 2 === 0
                    ? "md:pr-[calc(50%+2rem)] md:text-right"
                    : "md:pl-[calc(50%+2rem)]"
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-5 w-2.5 h-2.5 rounded-full ${getDotStyles(
                    event.type
                  )} z-10`}
                />

                <div
                  className={`p-5 border rounded-lg ${getTypeStyles(
                    event.type
                  )} transition-colors`}
                >
                  <span className="text-xs font-mono text-vyra-red">
                    {event.date}
                  </span>
                  <h3
                    className={`text-lg font-bold mt-1 ${
                      event.type === "breakthrough" || event.type === "win"
                        ? "text-vyra-red"
                        : "text-vyra-heading"
                    }`}
                  >
                    {event.title}
                  </h3>
                  <p className="text-sm text-vyra-text mt-2 leading-relaxed">
                    {event.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
