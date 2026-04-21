"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const photos = [
  {
    src: "/images/robot-front.jpg",
    alt: "VYRA.ADV — full robot front view",
    caption: "The finished robot — 33 chassis iterations later",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/cad.jpg",
    alt: "Fusion 360 CAD design on screen",
    caption: "Designing in Fusion 360 — handwritten notes scattered everywhere",
    span: "",
  },
  {
    src: "/images/workspace.jpg",
    alt: "Late night development workspace",
    caption: "The workspace — monitors, wires, and the robot at 2 AM",
    span: "",
  },
  {
    src: "/images/shaan-desk.jpg",
    alt: "Shaan working at his desk",
    caption: "Testing and debugging — screens filled with code and camera feeds",
    span: "md:col-span-2",
  },
  {
    src: "/images/robot-camera.jpg",
    alt: "Pi Camera Module 3 mounted on chassis",
    caption: "Pi Camera Module 3 — Sony IMX708, the robot's eyes",
    span: "",
  },
  {
    src: "/images/robot-closeup.jpg",
    alt: "VYRA.ADV close-up detail",
    caption: "Close-up — every wire routed through custom chassis slots",
    span: "",
  },
  {
    src: "/images/wiring.jpg",
    alt: "Internal wiring of the robot",
    caption: "100+ wires, all routed internally",
    span: "",
  },
  {
    src: "/images/build-phase.jpg",
    alt: "Building phase of the robot",
    caption: "Mid-build — components taking shape",
    span: "",
  },
  {
    src: "/images/team-robot.jpg",
    alt: "Team with VYRA.ADV at competition",
    caption: "Shaan and Dharav with VYRA at the venue",
    span: "md:col-span-2",
  },
  {
    src: "/images/late-night.jpg",
    alt: "Late night testing session",
    caption: "Another late night. Another test run.",
    span: "",
  },
  {
    src: "/images/final-build.jpg",
    alt: "Final build before competition",
    caption: "Final assembly — days before competition",
    span: "",
  },
  {
    src: "/images/team-edited.jpg",
    alt: "Team photo at Robofest",
    caption: "At the Robofest Grand Finale, Vigyaan Bhawan, Science City",
    span: "md:col-span-2",
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 bg-vyra-surface/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-gradient-to-r from-vyra-red to-transparent" />
            <h2 className="text-xs font-mono text-vyra-red uppercase tracking-[0.3em]">
              Gallery
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: 0.03 * i }}
              className={`relative aspect-square overflow-hidden rounded-lg border border-vyra-border cursor-pointer group ${photo.span}`}
              onClick={() => setLightbox(i)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-vyra-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="absolute bottom-3 left-3 right-3 text-xs text-vyra-text opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-8 cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[85vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[lightbox].src}
                alt={photos[lightbox].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
              <p className="absolute bottom-4 left-0 right-0 text-center text-sm text-vyra-muted">
                {photos[lightbox].caption}
              </p>

              {/* Navigation */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox(
                    lightbox > 0 ? lightbox - 1 : photos.length - 1
                  );
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-vyra-bg/80 text-vyra-heading hover:bg-vyra-red/20 transition-colors"
              >
                ←
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox(
                    lightbox < photos.length - 1 ? lightbox + 1 : 0
                  );
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-vyra-bg/80 text-vyra-heading hover:bg-vyra-red/20 transition-colors"
              >
                →
              </button>

              {/* Close */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-2 right-2 w-10 h-10 flex items-center justify-center rounded-full bg-vyra-bg/80 text-vyra-heading hover:bg-vyra-red/20 transition-colors text-lg"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
