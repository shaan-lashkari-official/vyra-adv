"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const specs = [
  {
    category: "COMPUTE",
    label: "Raspberry Pi 5",
    detail: "BCM2712, 4× Cortex-A76 @ 2.4 GHz, 8 GB LPDDR4X",
  },
  {
    category: "VISION",
    label: "Pi Camera Module 3",
    detail: "Sony IMX708, 12 MP autofocus, dual-stream CSI-2",
  },
  {
    category: "MOTORS",
    label: "4× BO Geared DC + Mecanum",
    detail: "Omnidirectional movement, 2× L298N H-Bridge drivers",
  },
  {
    category: "IR SENSOR",
    label: "SmartElex RLS-08",
    detail: "8-channel reflectance array, 10kΩ voltage dividers",
  },
  {
    category: "ULTRASONIC",
    label: "2× HC-SR04",
    detail: "Front + rear ranging, 10cm stop threshold",
  },
  {
    category: "POWER",
    label: "2× 18650 3S Packs",
    detail: "11.1V parallel configuration",
  },
  {
    category: "CHASSIS",
    label: "3D-Printed PETG",
    detail: "Apple Red, 33 iterations, 10 parts, 464.78g",
  },
  {
    category: "GPIO",
    label: "26/26 Pins Used",
    detail: "Zero spare. Every pin allocated.",
  },
];

const keyNumbers = [
  { value: "30", unit: "FPS", desc: "Processing speed" },
  { value: "33", unit: "iterations", desc: "Chassis designs" },
  { value: "100+", unit: "wires", desc: "Internal routing" },
  { value: "₹18,413", unit: "total", desc: "Documented cost" },
];

export default function Specs() {
  return (
    <section id="specs" className="py-24 md:py-32 px-6">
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
              Hardware
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-vyra-red to-transparent" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Robot image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 relative aspect-[3/4] rounded-lg overflow-hidden border border-vyra-border"
          >
            <Image
              src="/images/robot-front.jpg"
              alt="VYRA.ADV robot - front view showing mecanum wheels, ultrasonic sensors, camera module, and IR sensor array"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-vyra-bg/80 via-transparent to-vyra-bg/20" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-xs font-mono text-vyra-red">VYRA.ADV</p>
              <p className="text-xs text-vyra-muted mt-1">
                18cm × 20cm × 25cm — Designed in Fusion 360, printed on Bambu
                Lab X1C
              </p>
            </div>
          </motion.div>

          {/* Spec cards */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-3">
            {specs.map((spec, i) => (
              <motion.div
                key={spec.category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                className="p-4 border border-vyra-border rounded-lg bg-vyra-surface/30 hover:border-vyra-red/20 transition-colors"
              >
                <span className="text-[10px] font-mono text-vyra-red tracking-wider">
                  {spec.category}
                </span>
                <p className="text-sm font-semibold text-vyra-heading mt-1">
                  {spec.label}
                </p>
                <p className="text-xs text-vyra-muted mt-1 leading-relaxed">
                  {spec.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key numbers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {keyNumbers.map((num) => (
            <div
              key={num.desc}
              className="text-center p-6 border border-vyra-border/50 rounded-lg"
            >
              <span className="text-3xl md:text-4xl font-bold text-vyra-heading">
                {num.value}
              </span>
              <span className="text-sm text-vyra-red ml-1 font-mono">
                {num.unit}
              </span>
              <p className="text-xs text-vyra-muted mt-2">{num.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
