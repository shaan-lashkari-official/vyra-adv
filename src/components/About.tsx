"use client";

import { motion } from "framer-motion";

const capabilities = [
  { label: "Lane Following", detail: "PD control at 30 FPS", icon: "⟶" },
  { label: "Traffic Signals", detail: "YOLOv8n detection", icon: "◉" },
  { label: "Obstacle Avoidance", detail: "Mecanum strafing", icon: "⟷" },
  { label: "Reverse Parking", detail: "Rear ultrasonic", icon: "▣" },
  { label: "QR Scanning", detail: "Dual decoder + TTS", icon: "⊞" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-gradient-to-r from-vyra-red to-transparent" />
            <h2 className="text-xs font-mono text-vyra-red uppercase tracking-[0.3em]">
              The Project
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div {...fadeUp}>
            <h3 className="text-3xl md:text-4xl font-bold text-vyra-heading leading-tight mb-6">
              A fully autonomous robot that drives itself.
            </h3>
            <p className="text-vyra-text leading-relaxed mb-4">
              VYRA.ADV navigates a 3m × 4m indoor track — following black-tape
              lanes on white laminated board, detecting traffic signals, avoiding
              obstacles, scanning QR codes, and reverse parking into a designated
              zone. All autonomously.
            </p>
            <p className="text-vyra-muted leading-relaxed mb-4">
              Everything runs on a Raspberry Pi 5. No remote control. No GPU. No
              cloud. All processing happens locally at 30 FPS on ARM — at the
              competition venue, independent of connectivity.
            </p>
            <p className="text-vyra-muted leading-relaxed">
              Built for{" "}
              <span className="text-vyra-text">Robofest Gujarat 5.0</span>,
              organized by the Gujarat Council on Science and Technology
              (GUJCOST), Government of Gujarat — India&apos;s biggest robotics
              competition.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-video rounded-lg overflow-hidden border border-vyra-border bg-vyra-surface"
          >
            <iframe
              src="https://www.youtube.com/embed/kP-D8-jWoqQ"
              title="VYRA.ADV - Robofest Gujarat 5.0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="group p-4 border border-vyra-border rounded-lg bg-vyra-surface/50 hover:border-vyra-red/30 hover:bg-vyra-surface transition-all cursor-default"
            >
              <span className="text-lg text-vyra-red opacity-60 group-hover:opacity-100 transition-opacity">
                {cap.icon}
              </span>
              <div className="text-sm font-medium text-vyra-heading mt-2">
                {cap.label}
              </div>
              <div className="text-xs text-vyra-muted font-mono mt-1">
                {cap.detail}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
