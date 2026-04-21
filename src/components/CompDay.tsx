"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
  transition: { duration: 0.6 },
};

export default function CompDay() {
  return (
    <section className="py-24 md:py-32 px-6 bg-vyra-surface/50">
      <div className="max-w-4xl mx-auto">
        <motion.div {...fadeUp}>
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-gradient-to-r from-vyra-red to-transparent" />
            <h2 className="text-xs font-mono text-vyra-red uppercase tracking-[0.3em]">
              March 22, 2026
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        <motion.h3
          {...fadeUp}
          className="text-3xl md:text-4xl font-bold text-vyra-heading leading-tight mb-12"
        >
          Everything that could go wrong,
          <br />
          <span className="text-vyra-red">went wrong.</span>
        </motion.h3>

        <div className="space-y-8">
          <motion.div
            {...fadeUp}
            className="p-6 border-l-2 border-orange-500/50 bg-orange-500/5 rounded-r-lg"
          >
            <h4 className="font-mono text-sm text-orange-400 mb-2">
              RULE CHANGE
            </h4>
            <p className="text-vyra-text text-sm leading-relaxed">
              Testing day (March 21), they were told custom props — traffic
              lights, QR codes — were allowed. Competition day, the jury said
              no. Months of training a YOLOv8n model on custom traffic lights.
              Months of QR code integration. Gone. The systems that made
              VYRA.ADV special were now useless.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-6 border-l-2 border-red-500/50 bg-red-500/5 rounded-r-lg"
          >
            <h4 className="font-mono text-sm text-red-400 mb-2">
              SOLDERING IRON
            </h4>
            <p className="text-vyra-text text-sm leading-relaxed">
              While fixing a last-minute connection, the soldering iron
              exploded in Shaan&apos;s hand. A sharp spike of pain for 10-15
              seconds, like an electric shock, then it faded. They borrowed a
              replacement from a competitor and kept going.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 border-l-2 border-yellow-500/50 bg-yellow-500/5 rounded-r-lg"
          >
            <h4 className="font-mono text-sm text-yellow-400 mb-2">
              HARDWARE FAILURE
            </h4>
            <p className="text-vyra-text text-sm leading-relaxed">
              Loose breadboard jumper wires caused intermittent motor failures
              at the venue. Connections that held through hundreds of test runs
              at home became unreliable under the stress of competition. The
              team adapted and focused on what still worked.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 border-l-2 border-vyra-red bg-vyra-red/5 rounded-r-lg"
          >
            <h4 className="font-mono text-sm text-vyra-red mb-2">
              WHAT SURVIVED
            </h4>
            <p className="text-vyra-text text-sm leading-relaxed">
              Lane following held. Obstacle avoidance held. The core CV
              pipeline — 12 scan-lines, adaptive thresholding, PD steering
              — ran exactly as designed. The engineering survived. Not
              everything worked. But what mattered, worked.
            </p>
          </motion.div>
        </div>

        {/* Competition image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 grid md:grid-cols-2 gap-4"
        >
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-vyra-border">
            <Image
              src="/images/competition-1.jpg"
              alt="VYRA.ADV at competition venue"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-vyra-border">
            <Image
              src="/images/competition-2.jpg"
              alt="Team at Robofest Gujarat 5.0"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
