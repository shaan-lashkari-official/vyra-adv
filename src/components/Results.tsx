"use client";

import { motion } from "framer-motion";

const podium = [
  {
    place: "1st",
    team: "Delhi Public School Anand",
    prize: "₹5,00,000",
    mentor: "Mr. Jatin Mistry",
  },
  {
    place: "2nd",
    team: "M.U. Patel Technical High School",
    prize: "₹3,00,000",
    mentor: "Mr. Hasit I. Pathak",
  },
  {
    place: "3rd",
    team: "Jamnabai Narsee School",
    prize: "₹2,00,000",
    mentor: "Mr. Monal Devendra",
    highlight: true,
  },
];

const prizeBreakdown = [
  { stage: "Ideation", amount: "₹25,000" },
  { stage: "Proof of Concept", amount: "₹1,00,000" },
  { stage: "Finals", amount: "₹2,00,000" },
];

export default function Results() {
  return (
    <section id="results" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-gradient-to-r from-vyra-red to-transparent" />
            <h2 className="text-xs font-mono text-vyra-red uppercase tracking-[0.3em]">
              Results
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        {/* Big result */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-vyra-muted font-mono text-sm mb-4">
            Robofest Gujarat 5.0 — AI Autonomous Driving Bots
          </p>
          <h3 className="text-6xl md:text-8xl font-bold text-vyra-heading">
            3<span className="text-vyra-red">rd</span> Place
          </h3>
          <p className="text-2xl md:text-3xl font-mono text-vyra-red mt-4">
            ₹3,25,000
          </p>
          <p className="text-vyra-muted text-sm mt-2">Total prize money across all stages</p>
        </motion.div>

        {/* Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-4 mb-12"
        >
          {podium.map((p, i) => (
            <motion.div
              key={p.place}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className={`p-6 border rounded-lg text-center ${
                p.highlight
                  ? "border-vyra-red bg-vyra-red/5"
                  : "border-vyra-border bg-vyra-surface/30"
              }`}
            >
              <span
                className={`text-3xl font-bold ${
                  p.highlight ? "text-vyra-red" : "text-vyra-heading"
                }`}
              >
                {p.place}
              </span>
              <p className="text-sm text-vyra-heading mt-2 font-medium">
                {p.team}
              </p>
              <p className="text-lg font-mono text-vyra-red mt-1">
                {p.prize}
              </p>
              <p className="text-xs text-vyra-muted mt-1">
                Mentor: {p.mentor}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Key insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="p-6 border border-vyra-red/30 rounded-lg bg-vyra-red/5 text-center mb-12"
        >
          <p className="text-vyra-heading text-lg font-medium">
            All three winners were school teams.
          </p>
          <p className="text-vyra-text text-sm mt-2">
            Not a single polytechnic or university team made the podium. Shaan
            and Dharav were 9th-10th grade students competing against
            polytechnic and engineering diploma students.
          </p>
        </motion.div>

        {/* Prize breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="p-6 border border-vyra-border rounded-lg"
        >
          <h4 className="text-xs font-mono text-vyra-muted uppercase tracking-wider mb-4">
            Prize Breakdown
          </h4>
          <div className="space-y-3">
            {prizeBreakdown.map((p) => (
              <div
                key={p.stage}
                className="flex justify-between items-center py-2 border-b border-vyra-border/30 last:border-0"
              >
                <span className="text-sm text-vyra-text">{p.stage}</span>
                <span className="text-sm font-mono text-vyra-heading">
                  {p.amount}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2 border-t border-vyra-red/30">
              <span className="text-sm font-semibold text-vyra-heading">
                Total
              </span>
              <span className="text-lg font-mono font-bold text-vyra-red">
                ₹3,25,000
              </span>
            </div>
          </div>
          <p className="text-xs text-vyra-muted mt-4">
            Entirely self-funded from competition prize money. No school funds
            used. Documented hardware cost: ₹18,412.57.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
