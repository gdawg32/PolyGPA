import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import useDocumentTitle from "../hooks/useDocumentTitle";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function About() {
  useDocumentTitle("PolyGPA - About");

  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-24">

      <motion.h2
        custom={0.1} initial="hidden" animate="visible" variants={fadeUp}
        className="
          font-serif text-[#0f172a] tracking-[-0.05em] leading-[0.9]
          text-[2.8rem] sm:text-[3.8rem] lg:text-[5rem] max-w-2xl mb-16
        "
      >
        Built for<br />
        <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
          Kerala Poly
        </span>
        <br />students.
      </motion.h2>

      {/* ── Cards grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Story */}
        <motion.div
          custom={0.18} initial="hidden" animate="visible" variants={fadeUp}
          className="
            lg:col-span-2
            rounded-[2rem] border border-white/50
            bg-white/60 backdrop-blur-xl
            p-8
            shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)]
          "
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-violet-500 font-medium mb-5">
            The story
          </p>
          <p className="text-[15px] leading-[1.8] text-gray-600 mb-4">
            PolyGPA started in <span className="font-semibold text-gray-800">2023</span> as
            a simple tool to help Kerala Polytechnic students calculate their SGPA without
            manually digging through grade-point tables. Back then, the syllabus was leaner
            and the branch list was short.
          </p>
          <p className="text-[15px] leading-[1.8] text-gray-600">
            Since then, the DTE Kerala syllabus has seen meaningful updates as new branches
            were added, subject credits were revised, and the grading structure evolved.
            PolyGPA has been updated to reflect all of this, covering{" "}
            <span className="font-semibold text-gray-800">43 branches</span> across the
            2021 Scheme.
          </p>
        </motion.div>

        {/* Stack */}
        <motion.div
          custom={0.26} initial="hidden" animate="visible" variants={fadeUp}
          className="
            rounded-[2rem] border border-white/50
            bg-white/60 backdrop-blur-xl
            p-8
            shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)]
          "
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-violet-500 font-medium mb-5">
            Tech stack
          </p>
          
          {/* Old */}
          <div className="mb-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gray-300 mb-3">
              Before (2023-2026)
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                {
                  name: "Django",
                  logo: "https://cdn.simpleicons.org/django/9CA3AF",
                },
                {
                  name: "HTML",
                  logo: "https://cdn.simpleicons.org/html5/9CA3AF",
                },
                {
                  name: "Supabase",
                  logo: "https://cdn.simpleicons.org/supabase/9CA3AF",
                },
                {
                  name: "Tailwind",
                  logo: "https://cdn.simpleicons.org/tailwindcss/9CA3AF",
                },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="group flex items-center gap-2 rounded-2xl border border-gray-200/70 bg-white/70 backdrop-blur-sm px-4 py-2.5 shadow-sm transition-all duration-300 hover:border-gray-300 hover:shadow-md"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gray-100">
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="h-4.5 w-4.5 object-contain opacity-80"
                    />
                  </div>

                  <span className="text-[13px] font-medium text-gray-500 tracking-wide">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-black/[0.04] my-5" />

        {/* New */}
        <div className="mb-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-3">
            Now (2026-)
          </p>

          <div className="flex flex-wrap gap-3">
            {[
              {
                name: "React",
                logo: "https://cdn.simpleicons.org/react/61DAFB",
                bg: "bg-cyan-50",
                border: "border-cyan-100",
                text: "text-cyan-700",
              },
              {
                name: "Tailwind",
                logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
                bg: "bg-sky-50",
                border: "border-sky-100",
                text: "text-sky-700",
              },
            ].map((tech) => (
              <div
                key={tech.name}
                className={`group flex items-center gap-2 rounded-2xl border ${tech.border} ${tech.bg} backdrop-blur-sm px-4 py-2.5 shadow-sm transition-all duration-300 hover:shadow-md`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 shadow-inner">
                  <img
                    src={tech.logo}
                    alt={tech.name}
                    className="h-4.5 w-4.5 object-contain"
                  />
                </div>

                <span
                  className={`text-[13px] font-semibold tracking-wide ${tech.text}`}
                >
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
          <p className="text-[12px] leading-[1.7] text-gray-600">
            The rewrite dropped the backend entirely — no database, no server.
            Everything runs client-side. As a result, previously saved user data
            from the old version is no longer accessible.
          </p>
        </motion.div>

        {/* Support */}
        <motion.div
          custom={0.34} initial="hidden" animate="visible" variants={fadeUp}
          className="
            rounded-[2rem] border border-violet-100/80
            bg-gradient-to-br from-violet-50/60 to-indigo-50/40
            backdrop-blur-xl p-8
            shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)]
          "
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-violet-500 font-medium mb-5">
            Support
          </p>
          <p className="text-[14px] leading-[1.75] text-gray-500 mb-6">
            PolyGPA is free, with no ads and no data collection. If it helped
            you, a small UPI contribution keeps it running.
          </p>
          
            <a href="upi://pay?pa=gnroll98@oksbi&pn=PolyGPA&cu=INR"
            className="
              group inline-flex items-center gap-2
              px-5 py-3 rounded-full
              bg-violet-600 hover:bg-violet-700
              text-white text-[13px] font-medium
              transition-colors shadow-[0_8px_24px_-6px_rgba(109,40,217,0.4)]
            "
          >
            Pay via UPI
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>

        {/* Built by */}
        <motion.div
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="
            lg:col-span-2
            rounded-[2rem] border border-white/50
            bg-white/60 backdrop-blur-xl p-8
            shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)]
            flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6
          "
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-violet-500 font-medium mb-4">
              Built by
            </p>

            <p className="text-[1.55rem] font-semibold tracking-tight text-gray-800 leading-none">
              Gauresh P A
            </p>

            <p className="text-[13px] text-gray-400 mt-1.5">
              Diploma · Computer Hardware Engineering (2020-2023)
            </p>

            <p className="text-[13px] text-gray-400 mt-1.5">
              B.Tech · Computer Science and Engineering (2023-2026) Lateral Entry
            </p>

            <a
              href="mailto:gaureshpa724@gmail.com"
              className="
                inline-flex items-center gap-2
                mt-4 text-[13px] font-medium
                text-violet-600 hover:text-violet-700
                transition-colors
              "
            >
              <Mail size={14} />

              gaureshpa@gmail.com
            </a>
          </div>

          <a
            href="https://linkedin.com/in/gaureshpa"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group flex items-center gap-2.5
              px-5 py-3 rounded-full shrink-0
              border border-black/[0.07]
              bg-white/80 backdrop-blur-sm
              text-[13px] font-medium text-gray-700
              hover:border-violet-200 hover:text-violet-700
              transition-colors
            "
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>

            LinkedIn

            <ArrowUpRight
              size={13}
              className="
                text-gray-400
                group-hover:text-violet-500
                transition-all
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
            />
          </a>
        </motion.div>      

      </div>
    </section>
  );
}