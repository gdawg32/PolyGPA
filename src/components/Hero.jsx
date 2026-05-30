import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import PhoneMockup from "./PhoneMockup";
import useDocumentTitle from "../hooks/useDocumentTitle";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero() {
  useDocumentTitle("PolyGPA - Kerala Polytechnic CGPA Calculator");
  return (
    <section className="relative overflow-hidden">

      <div className="
        mx-auto
        max-w-7xl
        px-6
        lg:px-8

        /* Explicit tight padding for mobile, clearing the navbar */
        pt-6
        sm:pt-8
        lg:pt-0

        min-h-0
        lg:min-h-[85vh]

        flex
        flex-col
        lg:flex-row
        items-start
        lg:items-center
        ">

        <div className="
          w-full

          grid
          grid-cols-1
          lg:grid-cols-12

          gap-8
          lg:gap-16

          items-start
          lg:items-center
        ">

          {/* LEFT */}
          <div className="
            lg:col-span-7
            relative
            z-10
          ">

            {/* Accent */}
            <motion.div
              custom={0.1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
                flex
                items-center
                gap-3

                mb-6
                lg:mb-10
              "
            >




            </motion.div>

            {/* Heading */}
            <motion.h1
              custom={0.2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
                font-serif
                text-[#0f172a]

                tracking-[-0.07em]
                leading-[1.07]

                max-w-5xl

                text-[3.2rem]
                sm:text-[4.6rem]
                md:text-[6rem]
                lg:text-[7rem]
                xl:text-[7.5rem]
              "
            >

              Calculate
              <br />

              <span className="relative inline-block">

              <span className="
                inline-block
                pr-2

                bg-gradient-to-r
                from-violet-600
                via-purple-600
                to-indigo-600
                bg-clip-text
                text-transparent
              ">

                <TypeAnimation
                  sequence={[
                    "Your CGPA",
                    3500,
                    "Your SGPA",
                    2000,
                    "Your Percentage",
                    2000,
                  ]}
                  wrapper="span"
                  speed={40}
                  repeat={Infinity}
                  cursor={false}
                />

              </span>

                <div className="
                  absolute
                  -bottom-1
                  left-0

                  h-3
                  w-full

                  rounded-full

                  bg-violet-400/20
                  blur-xl
                " />

              </span>

              <br />
              Effortlessly

            </motion.h1>

            {/* Paragraph */}
            <motion.p
              custom={0.35}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
                mt-5
                lg:mt-8

                max-w-xl

                text-[15px]
                sm:text-lg
                md:text-xl

                leading-relaxed

                text-gray-500
              "
            >
              Designed for Polytechnic students in Kerala under
              the State Board of Technical Education, Kerala.
            </motion.p>


          </div>

        {/* RIGHT */}
        <div className="
          hidden lg:flex
          lg:col-span-5
          h-0 lg:h-auto
          overflow-hidden lg:overflow-visible
          relative items-center justify-end
          pt-20 lg:pt-0
        ">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[480px] h-[560px] flex items-center justify-center"
          >

            {/* Ambient glow */}
            <div className="absolute w-[300px] h-[300px] bg-violet-200/25 blur-[90px] rounded-full pointer-events-none" />

            {/* Phone floating */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <PhoneMockup>

                {/* ── Screen UI ── */}
                <div className="flex flex-col h-full pt-10">

                  {/* Header */}
                  <div className="px-5 pt-4 pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.28em] text-gray-400 font-medium">
                          Computer Engineering
                        </p>
                        <p className="text-[14px] font-semibold text-gray-800 mt-0.5 tracking-tight">
                          Semester 4
                        </p>
                      </div>
                      <span className="
                        text-[9px] font-medium
                        px-2.5 py-1 rounded-full
                        bg-violet-100 text-violet-600
                      ">
                        2021 Scheme
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="mx-5 h-px bg-black/[0.05]" />

                  {/* Column labels */}
                  <div className="flex items-center px-5 pt-3 pb-1">
                    <span className="flex-1 text-[8px] uppercase tracking-[0.28em] text-gray-300 font-medium">
                      Subject
                    </span>
                    <span className="text-[8px] uppercase tracking-[0.28em] text-gray-300 font-medium w-9 text-center">
                      Grade
                    </span>
                    <span className="text-[8px] uppercase tracking-[0.28em] text-gray-300 font-medium w-6 text-right">
                      Pt
                    </span>
                  </div>

                  {/* Subject rows */}
                  <div className="flex-1 px-5">
                    {[
                      { name: "Mathematics IV",    grade: "O",  pts: 10 },
                      { name: "OOP with Python",   grade: "A+", pts:  9 },
                      { name: "Data Structures",   grade: "A+", pts:  9 },
                      { name: "Comp. Networks",    grade: "A",  pts:  8 },
                    ].map(({ name, grade, pts }, i) => (
                      <motion.div
                        key={name}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.45 + i * 0.09,
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                          flex items-center
                          py-[11px]
                          border-b border-black/[0.04]
                          last:border-none
                        "
                      >
                        <div className={`
                          w-1.5 h-1.5 rounded-full mr-3 shrink-0
                          ${pts === 10
                            ? "bg-violet-500 shadow-[0_0_6px_rgba(139,92,246,0.6)]"
                            : pts === 9
                            ? "bg-indigo-400"
                            : "bg-gray-300"}
                        `} />
                        <span className="flex-1 text-[12px] font-medium text-gray-700 leading-tight">
                          {name}
                        </span>
                        <span className={`
                          text-[11px] font-semibold w-9 text-center
                          ${pts === 10 ? "text-violet-600" : pts === 9 ? "text-indigo-500" : "text-gray-400"}
                        `}>
                          {grade}
                        </span>
                        <span className={`
                          text-[12px] font-bold w-6 text-right
                          ${pts === 10 ? "text-violet-500" : pts === 9 ? "text-indigo-400" : "text-gray-400"}
                        `}>
                          {pts}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* SGPA result */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="
                      mx-4 mb-5
                      rounded-2xl
                      bg-gradient-to-br from-violet-600 to-indigo-600
                      px-5 py-4
                      flex items-center justify-between
                    "
                  >
                    <div>
                      <p className="text-[8.5px] uppercase tracking-[0.25em] text-white/55 font-medium">
                        Your SGPA
                      </p>
                      <p className="text-[10px] text-white/40 mt-4 leading-snug">
                        4 subjects<br />13 credits
                      </p>
                    </div>
                    <div className="text-right">
                      <motion.span
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[3.2rem] font-semibold tracking-tight text-white leading-none"
                      >
                        9.1
                      </motion.span>
                      <p className="text-[9.5px] text-white/50 mt-1">+0.20 from S3 ↑</p>
                    </div>
                  </motion.div>

                </div>
              </PhoneMockup>
            </motion.div>

            {/* Floating: Branches */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
              transition={{
                opacity: { delay: 0.85, duration: 0.5 },
                x:       { delay: 0.85, duration: 0.5 },
                y: { delay: 1.2, duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="
                absolute left-4 top-[110px] z-20
                px-4 py-3.5 rounded-2xl
                border border-white/60
                bg-white/85 backdrop-blur-xl
                shadow-[0_6px_30px_-10px_rgba(0,0,0,0.1)]
              "
            >
              <p className="text-[8.5px] uppercase tracking-[0.25em] text-gray-400">Branches</p>
              <p className="text-[1.7rem] font-semibold tracking-tight text-[#111827] mt-0.5 leading-none">
                40+
              </p>
            </motion.div>

          </motion.div>
        </div>

        </div>

      </div>

    </section>
  );
}