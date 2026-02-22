"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import BackgroundCanvas from "@/components/BackgroundCanvas";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center overflow-hidden text-white">
      {/* 3D Background */}
      <BackgroundCanvas />

      <div className="relative mx-auto max-w-6xl px-6 py-44 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          {/* Top Label with Subtle Glow */}
          <div className="mb-12 text-base tracking-[0.25em] uppercase font-bold text-white relative inline-block">
            <span className="relative z-10">GlideFlow Dublin</span>
            <span className="absolute inset-0 -z-10 blur-xl opacity-30 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400"></span>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.02] text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.25)]">
            Skate
            <br />
            <span className="bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
              Sharpening
            </span>
          </h1>

          {/* Subtitle with Subtle Accent Line */}
          <p className="mt-10 text-xl md:text-2xl font-semibold text-white/85 leading-relaxed tracking-tight relative inline-block">
            <span className="relative z-10">
              Precision hollow tuning. Clean edges. Performance feel.
            </span>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-40"></span>
          </p>

          {/* CTA Buttons */}
          <div className="mt-16 flex flex-col sm:flex-row gap-6 justify-center">
            {/* Primary Button */}
            <Link
              href="/booking"
              className="px-10 py-4 bg-white text-black rounded-full font-semibold transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              Book Appointment
            </Link>

            {/* Improved Hollow Guide Button */}
            <Link
              href="/hollows"
              className="group relative px-10 py-4 rounded-full font-medium text-white border border-white/25 overflow-hidden transition duration-500 hover:border-white"
            >
              <span className="relative z-10 transition group-hover:tracking-wide">
                Hollow Guide
              </span>

              {/* sliding light */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>

              {/* subtle glow on hover */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 bg-cyan-400 blur-xl"></span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom depth fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-black via-black/70 to-transparent" />
    </main>
  );
}
