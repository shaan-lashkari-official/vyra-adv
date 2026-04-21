"use client";

import { motion } from "framer-motion";

export default function Museum() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-gradient-to-r from-vyra-red to-transparent" />
            <h2 className="text-xs font-mono text-vyra-red uppercase tracking-[0.3em]">
              Where She Lives Now
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-lg md:text-xl text-vyra-text leading-relaxed">
            After the competition, VYRA.ADV was submitted to the{" "}
            <span className="text-vyra-heading font-medium">
              Regional Science Museum, Patan
            </span>{" "}
            for permanent display.
          </p>

          <div className="my-12 border border-vyra-border rounded-lg p-8 bg-vyra-surface/30">
            <p className="text-vyra-text leading-relaxed italic text-sm md:text-base">
              &quot;Before handing her over, we signed our names on the chassis.
              We stood there one last time — Shaan, Dharav — looking at
              something we built from nothing. 8 months of our lives pressed
              into red PETG and copper wire.&quot;
            </p>
            <p className="text-vyra-text leading-relaxed italic text-sm md:text-base mt-4">
              &quot;I turned back and walked away. It felt like raising a
              daughter and letting her go.&quot;
            </p>
            <p className="text-vyra-red font-mono text-sm mt-6">— Shaan</p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 border border-vyra-border rounded-full">
              <div className="w-2 h-2 rounded-full bg-vyra-red animate-pulse" />
              <span className="text-sm text-vyra-muted font-mono">
                On permanent display — Regional Science Museum, Patan, Gujarat
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
