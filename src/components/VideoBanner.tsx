"use client";

import { motion } from "framer-motion";

export default function VideoBanner() {
  return (
    <section className="relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-center text-xs font-mono text-vyra-red uppercase tracking-[0.3em] py-6">
          Watch the Journey
        </p>

        <div className="relative w-full aspect-video">
          <iframe
            src="https://www.youtube.com/embed/LZTaUkUa7Ic?rel=0"
            title="VYRA.ADV — A Victory Built Brick by Brick"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>

        <p className="text-center text-vyra-muted text-xs font-mono py-4">
          A Victory Built Brick by Brick
        </p>
      </motion.div>
    </section>
  );
}
