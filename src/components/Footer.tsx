"use client";

import { motion } from "framer-motion";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/shaan-lashkari-official/ROBOFEST5-Vyra-ADV",
    desc: "Source code & documentation",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/watch?v=kP-D8-jWoqQ",
    desc: "The victory video",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/shaan-lashkari-0a87631a4",
    desc: "Shaan Lashkari",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/shaanlashkari",
    desc: "@shaanlashkari",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-vyra-border bg-vyra-surface/30">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 border border-vyra-border rounded-lg hover:border-vyra-red/30 transition-colors"
              >
                <span className="text-sm font-medium text-vyra-heading group-hover:text-vyra-red transition-colors">
                  {link.label} ↗
                </span>
                <p className="text-xs text-vyra-muted mt-1">{link.desc}</p>
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-vyra-border mb-8" />

          {/* Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-vyra-muted">
            <div className="text-center md:text-left">
              <p>
                <span className="text-vyra-heading font-medium">VYRA.ADV</span>{" "}
                — Versatile YOLO Robotic Architecture, Autonomous Driving
                Vehicle
              </p>
              <p className="mt-1">
                Jamnabai Narsee School, GIFT City, Gandhinagar, Gujarat 382028
              </p>
            </div>
            <div className="text-center md:text-right font-mono">
              <p className="text-vyra-muted">
                Built with sleepless nights
                <br />
                and burning circuits.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
