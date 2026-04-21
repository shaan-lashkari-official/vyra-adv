"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Red ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-vyra-red/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-32 h-px bg-gradient-to-r from-vyra-red/50 to-transparent" />
      <div className="absolute top-0 left-0 w-px h-32 bg-gradient-to-b from-vyra-red/50 to-transparent" />
      <div className="absolute bottom-0 right-0 w-32 h-px bg-gradient-to-l from-vyra-red/50 to-transparent" />
      <div className="absolute bottom-0 right-0 w-px h-32 bg-gradient-to-t from-vyra-red/50 to-transparent" />

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] xl:text-[13rem] font-bold tracking-tighter leading-[0.85]">
            VYRA<span className="text-vyra-red">.ADV</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 md:mt-8 text-vyra-muted font-mono text-xs sm:text-sm tracking-[0.2em] uppercase"
        >
          Versatile YOLO Robotic Architecture — Autonomous Driving Vehicle
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <span className="px-4 py-2 border border-vyra-border rounded-full text-sm font-mono text-vyra-text">
            3rd Place
          </span>
          <span className="px-4 py-2 border border-vyra-border rounded-full text-sm font-mono text-vyra-text">
            Robofest Gujarat 5.0
          </span>
          <span className="px-4 py-2 border border-vyra-red/40 rounded-full text-sm font-mono text-vyra-red">
            ₹3,25,000
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-8 text-vyra-muted text-sm max-w-md mx-auto leading-relaxed"
        >
          Built by two teenagers. 8 months. No GPU. No cloud.
          <br />
          Just a Raspberry Pi and everything they had.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-10 flex justify-center gap-4"
        >
          <a
            href="#about"
            className="px-6 py-3 bg-vyra-red text-white text-sm font-mono rounded hover:bg-vyra-red-bright transition-colors"
          >
            Explore the Build
          </a>
          <a
            href="https://github.com/shaan-lashkari-official/ROBOFEST5-Vyra-ADV"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-vyra-border text-vyra-text text-sm font-mono rounded hover:border-vyra-muted transition-colors"
          >
            View Source
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-5 h-8 border border-vyra-border rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-vyra-red rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
