"use client";

import { motion } from "framer-motion";

const threads = [
  {
    name: "IRSensor",
    freq: "200Hz",
    desc: "Reads 8 GPIO pins, detects boundary crossings",
    color: "bg-yellow-500/20 border-yellow-500/30 text-yellow-400",
  },
  {
    name: "USSensor",
    freq: "20Hz",
    desc: "Front + rear HC-SR04 distance with 30ms timeout",
    color: "bg-blue-500/20 border-blue-500/30 text-blue-400",
  },
  {
    name: "QRCamera",
    freq: "MAX",
    desc: "Dedicated frame feeder — lores Y-plane, center-crop, CLAHE",
    color: "bg-purple-500/20 border-purple-500/30 text-purple-400",
  },
  {
    name: "QRSensor",
    freq: "15Hz",
    desc: "Dual decoder: zxingcpp (primary) + pyzbar (fallback), 3s cooldown",
    color: "bg-purple-500/20 border-purple-500/30 text-purple-400",
  },
  {
    name: "TLSensor",
    freq: "5Hz",
    desc: "YOLOv8n inference — 5-frame deque voting (3/5 agreement)",
    color: "bg-green-500/20 border-green-500/30 text-green-400",
  },
  {
    name: "CVSensor",
    freq: "30Hz",
    desc: "12 scan-line lane detection — PD steering with lookahead",
    color: "bg-cyan-500/20 border-cyan-500/30 text-cyan-400",
  },
  {
    name: "MotorController",
    freq: "100Hz",
    desc: "Priority state machine — 20+ states, IR > Obstacle > QR > TL > CV",
    color: "bg-red-500/20 border-red-500/30 text-red-400",
  },
];

const designRules = [
  "Sensors NEVER touch motors — only MotorController owns GPIO output",
  "All shared state is mutex-locked (threading.Lock)",
  "Triple-redundancy motor shutdown: atexit + SIGTERM + try/finally",
  "Dual camera stream: main 2304×1296 for YOLO, lores 640×360 for CV/QR",
  "YUV420 lores Y-plane = free grayscale (no cvtColor needed)",
];

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="py-24 md:py-32 px-6 bg-vyra-surface/50"
    >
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
              Software Architecture
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-vyra-text max-w-2xl">
            1,383 lines of event-driven Python. 7 concurrent threads. One design
            rule:{" "}
            <span className="text-vyra-heading font-medium">
              sensors read, controller acts
            </span>
            . No thread ever touches a motor directly.
          </p>
        </motion.div>

        {/* Thread visualization */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-vyra-border" />

          <div className="space-y-3">
            {threads.map((thread, i) => (
              <motion.div
                key={thread.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.08 * i }}
                className="relative pl-10 md:pl-14"
              >
                {/* Dot on line */}
                <div
                  className={`absolute left-[11px] md:left-[19px] top-4 w-2.5 h-2.5 rounded-full border ${thread.color}`}
                />

                <div
                  className={`p-4 border rounded-lg ${thread.color} bg-opacity-5`}
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <code className="text-sm font-bold font-mono">
                      {thread.name}
                    </code>
                    <span className="text-xs px-2 py-0.5 rounded bg-vyra-bg/50 font-mono text-vyra-muted">
                      {thread.freq}
                    </span>
                  </div>
                  <p className="text-xs text-vyra-muted mt-2 leading-relaxed">
                    {thread.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Priority indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-6 border border-vyra-border rounded-lg bg-vyra-bg"
        >
          <h4 className="text-xs font-mono text-vyra-red uppercase tracking-wider mb-4">
            Priority Order (highest → lowest)
          </h4>
          <div className="flex flex-wrap gap-2 items-center">
            {["IR Boundary", "Obstacle", "QR Code", "Traffic Light", "Lane CV"].map(
              (p, i) => (
                <span key={p} className="flex items-center gap-2">
                  <span
                    className={`text-sm font-mono px-3 py-1.5 rounded border ${
                      i === 0
                        ? "border-red-500/30 text-red-400 bg-red-500/10"
                        : "border-vyra-border text-vyra-text bg-vyra-surface/30"
                    }`}
                  >
                    {p}
                  </span>
                  {i < 4 && (
                    <span className="text-vyra-muted text-xs">→</span>
                  )}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Design rules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 p-6 border border-vyra-border/50 rounded-lg"
        >
          <h4 className="text-xs font-mono text-vyra-muted uppercase tracking-wider mb-4">
            Key Design Decisions
          </h4>
          <ul className="space-y-2">
            {designRules.map((rule) => (
              <li
                key={rule}
                className="text-sm text-vyra-text flex items-start gap-2"
              >
                <span className="text-vyra-red mt-1 text-xs">▸</span>
                <span className="font-mono text-xs leading-relaxed">
                  {rule}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Tech stack bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 flex flex-wrap gap-2"
        >
          {[
            "Python 3.13",
            "OpenCV 4.12",
            "YOLOv8n",
            "TensorFlow Lite",
            "scikit-learn",
            "RPi.GPIO",
            "libcamera",
            "Linux 6.12",
          ].map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 border border-vyra-border rounded-full text-vyra-muted font-mono"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
