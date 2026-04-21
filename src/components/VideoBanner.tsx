"use client";

import { motion } from "framer-motion";

export default function VideoBanner() {
  return (
    <section className="relative py-16 md:py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-center text-xs font-mono text-vyra-red uppercase tracking-[0.3em] mb-8">
            Watch the Journey
          </p>

          <div className="relative aspect-video rounded-lg overflow-hidden border border-vyra-red/20 shadow-[0_0_60px_rgba(178,34,34,0.08)]">
            <iframe
              src="https://www.youtube.com/embed/LZTaUkUa7Ic?rel=0"
              title="VYRA.ADV — A Victory Built Brick by Brick"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>

          <p className="text-center text-vyra-muted text-xs font-mono mt-4">
            A Victory Built Brick by Brick
          </p>
        </motion.div>
      </div>
    </section>
  );
}
