import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import * as htmlToImage from "html-to-image";
import useDocumentTitle from "../hooks/useDocumentTitle";
import CGPAExport from "../components/CGPAExport";

const ALL_SEMS = [
  { id: "S1", label: "Semester 1", regularOnly: true  },
  { id: "S2", label: "Semester 2", regularOnly: true  },
  { id: "S3", label: "Semester 3", regularOnly: false },
  { id: "S4", label: "Semester 4", regularOnly: false },
  { id: "S5", label: "Semester 5", regularOnly: false },
  { id: "S6", label: "Semester 6", regularOnly: false },
];

const TYPES = [
  { id: "regular", label: "Regular",      desc: "Admitted from S1" },
  { id: "lateral", label: "Lateral Entry", desc: "Admitted from S3" },
];

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ── Segmented control ─────────────────────────────────────────────────────────
function SegmentedControl({ options, value, onChange }) {
  const refs = useRef([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const idx = options.findIndex(o => o.id === value);
    const el  = refs.current[idx];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value, options]);

  // Measure on mount
  useEffect(() => {
    const idx = options.findIndex(o => o.id === value);
    const el  = refs.current[idx];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, []);

  return (
    <div className="relative flex rounded-2xl border border-black/[0.06] bg-black/[0.02] p-1">
      <motion.div
        animate={{ left: pill.left, width: pill.width }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="absolute top-1 h-[calc(100%-8px)] rounded-xl bg-white shadow-sm border border-black/[0.05] pointer-events-none"
        style={{ left: pill.left, width: pill.width }}
      />
      {options.map((opt, i) => (
        <button
          key={opt.id}
          ref={el => (refs.current[i] = el)}
          onClick={() => onChange(opt.id)}
          className="relative z-10 flex-1 flex flex-col items-center py-3 px-4 transition-colors"
        >
          <span className={`text-[13px] font-semibold transition-colors ${value === opt.id ? "text-gray-800" : "text-gray-400"}`}>
            {opt.label}
          </span>
          <span className={`text-[10px] mt-0.5 transition-colors ${value === opt.id ? "text-gray-400" : "text-gray-300"}`}>
            {opt.desc}
          </span>
        </button>
      ))}
    </div>
  );
}

// ── Semester input row ────────────────────────────────────────────────────────
function SemRow({ sem, value, onChange, index, isLast }) {
  const inputRef = useRef(null);
  const numVal   = parseFloat(value);
  const valid    = value !== "" && !isNaN(numVal) && numVal >= 0 && numVal <= 10;

  return (
    <div
      className={`relative flex items-center gap-3 sm:gap-5 px-5 sm:px-6 transition-colors duration-500 ${!isLast ? "border-b border-black/[0.05]" : ""}`}
      style={{ minHeight: "72px" }}
    >
      <AnimatePresence>
        {valid && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(90deg, rgba(237,233,254,0.55) 0%, rgba(237,233,254,0.15) 60%, transparent 100%)" }}
          />
        )}
      </AnimatePresence>

      {/* Index */}
      <span className="relative z-10 flex-shrink-0 font-serif text-[11px] text-gray-300 select-none w-5 text-right leading-none">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Label */}
      <div className="relative z-10 flex-1 min-w-0 py-5 cursor-pointer" onClick={() => inputRef.current?.focus()}>
        <p className={`text-sm sm:text-[0.9375rem] font-semibold tracking-tight leading-tight transition-colors duration-300 ${valid ? "text-[#111827]" : "text-gray-400"}`}>
          {sem.label}
        </p>
        <p className="mt-0.5 text-[11px] text-gray-400 font-mono tracking-wide">
          {sem.id}
          <span className="font-sans mx-1.5 text-gray-300">·</span>
          SGPA
        </p>
      </div>

      {/* Value + input */}
      <div className="relative z-10 flex-shrink-0 flex items-center gap-3">
        <AnimatePresence mode="wait">
          {valid && (
            <motion.div
              key={value}
              initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-right"
            >
              <p className="text-xl font-bold tracking-tight text-[#111827] leading-none">
                {numVal.toFixed(2)}
              </p>
              <p className="text-[10px] text-gray-400 font-medium mt-0.5 leading-none">/ 10.00</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={`
          flex items-center h-10 w-24 rounded-2xl border transition-all duration-200 overflow-hidden
          ${valid ? "bg-violet-50 border-violet-300/60" : "bg-white/50 border-white/60"}
        `}>
          <input
            ref={inputRef}
            type="number"
            min="0" max="10" step="0.01"
            value={value}
            onChange={e => onChange(e.target.value)}
            onBlur={e => {
              const v = parseFloat(e.target.value);
              if (!isNaN(v)) onChange(Math.min(10, Math.max(0, v)).toFixed(2));
            }}
            placeholder="0.00"
            className={`
              w-full h-full px-3 text-sm font-semibold text-center
              bg-transparent border-none outline-none placeholder:text-gray-300
              [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none
              transition-colors duration-200
              ${valid ? "text-violet-600" : "text-gray-500"}
            `}
          />
        </div>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function CGPAPage() {
  const exportRef = useRef(null);
  useDocumentTitle("PolyGPA - CGPA Calculator");


  const [studentType, setStudentType] = useState(null);
  const [sgpaValues,  setSgpaValues]  = useState({});

  const activeSems = useMemo(() =>
    !studentType ? [] :
    studentType === "regular" ? ALL_SEMS : ALL_SEMS.filter(s => !s.regularOnly),
  [studentType]);

  const { cgpa, enteredCount } = useMemo(() => {
    const valid = activeSems.filter(s => {
      const v = parseFloat(sgpaValues[s.id]);
      return !isNaN(v) && v >= 0 && v <= 10 && sgpaValues[s.id] !== "";
    });
    if (!valid.length) return { cgpa: null, enteredCount: 0 };
    const sum = valid.reduce((a, s) => a + parseFloat(sgpaValues[s.id]), 0);
    return { cgpa: (sum / valid.length).toFixed(2), enteredCount: valid.length };
  }, [sgpaValues, activeSems]);

  const progress  = activeSems.length > 0 ? enteredCount / activeSems.length : 0;
  const allFilled = enteredCount === activeSems.length && activeSems.length > 0;
  const percentage = cgpa ? (parseFloat(cgpa) * 9.5).toFixed(1) : "0.0";

  const setVal     = (id, v) => setSgpaValues(p => ({ ...p, [id]: v }));
  const switchType = (type)  => { setStudentType(type); setSgpaValues({}); };

  const exportSemData = activeSems
    .filter(s => !isNaN(parseFloat(sgpaValues[s.id])))
    .map(s => ({ id: s.id, label: s.label, sgpa: parseFloat(sgpaValues[s.id]) }));

  const handleDownload = async () => {
  if (!exportRef.current || !cgpa) return;
  try {
    const url  = await htmlToImage.toPng(exportRef.current, {
      pixelRatio:      3,
      cacheBust:       true,
      skipFonts:       true,          // ← fixes the SecurityError
      backgroundColor: "#f8f7fc",
    });
    const link = document.createElement("a");
    link.download = `cgpa-${cgpa}.png`;
    link.href = url;
    link.click();
  } catch (e) { console.error(e); }
  };

  return (
    <main className="relative min-h-screen bg-[#fcfdff] overflow-x-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 h-[700px] w-[700px] rounded-full bg-violet-300/20 blur-[130px]" />
        <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-indigo-200/25 blur-[110px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-purple-100/30 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "linear-gradient(to right,#6d28d9 1px,transparent 1px),linear-gradient(to bottom,#6d28d9 1px,transparent 1px)", backgroundSize: "72px 72px" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* ── LEFT ── */}
          <div className="lg:col-span-7 pb-32 lg:pb-0">

            {/* Heading */}
            <motion.div custom={0.05} initial="hidden" animate="visible" variants={fadeUp}>
              
              <h1 className="font-serif tracking-[-0.065em] leading-[0.95] text-[#111827] text-[2.8rem] sm:text-[4rem] lg:text-[5rem]">
                Calculate your<br />
                <span className="bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
                  Total CGPA
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-500">
                Enter your SGPA for each semester. Your CGPA updates instantly.
              </p>
            </motion.div>

            {/* Student type */}
            <motion.div custom={0.15} initial="hidden" animate="visible" variants={fadeUp} className="mt-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[1px] bg-gradient-to-r from-violet-500 to-transparent" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-medium">Student Type</span>
              </div>
              <SegmentedControl
                options={TYPES}
                value={studentType || "regular"}
                onChange={switchType}
              />
            </motion.div>

            {/* Semester inputs */}
            <AnimatePresence>
              {studentType && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{    opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8"
                >
                  {/* Progress */}
                  <div className="mb-5 flex items-center justify-between gap-4">

                    {/* Semester pips */}
                    <div className="flex items-center gap-2">
                      {activeSems.map((sem) => {
                        const v     = parseFloat(sgpaValues[sem.id]);
                        const done  = !isNaN(v) && v >= 0 && v <= 10 && sgpaValues[sem.id] !== "";
                        return (
                          <div key={sem.id} className="flex flex-col items-center gap-1.5">
                            <motion.div
                              animate={{
                                backgroundColor: done ? "#7c3aed" : "transparent",
                                borderColor:     done ? "#7c3aed" : "#d1d5db",
                                scale:           done ? 1 : 1,
                              }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="h-2 w-2 rounded-full border"
                              style={{ backgroundColor: "transparent" }}
                            />
                            <span className="text-[9px] font-mono text-gray-300 leading-none">
                              {sem.id}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Count */}
                    <span className="flex-shrink-0 text-[11px] font-medium tabular-nums text-gray-400">
                      {enteredCount}
                      <span className="text-gray-300 mx-0.5">/</span>
                      {activeSems.length}
                    </span>

                  </div>

                  {/* Panel */}
                  <div className="rounded-[1.75rem] border border-white/60 bg-white/60 backdrop-blur-2xl overflow-hidden shadow-[0_12px_48px_-12px_rgba(0,0,0,0.08)]">
                    {activeSems.map((sem, i) => (
                      <SemRow
                        key={sem.id}
                        sem={sem}
                        index={i}
                        value={sgpaValues[sem.id] ?? ""}
                        onChange={v => setVal(sem.id, v)}
                        isLast={i === activeSems.length - 1}
                      />
                    ))}
                  </div>

                  {enteredCount > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 flex justify-end">
                      <button
                        onClick={() => setSgpaValues({})}
                        className="text-[12px] font-medium text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        Reset all
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── RIGHT ── */}
          <div className="hidden lg:block lg:col-span-5">
            <motion.div custom={0.25} initial="hidden" animate="visible" variants={fadeUp} className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/65 bg-white/65 backdrop-blur-2xl shadow-[0_30px_80px_-20px_rgba(109,40,217,0.14)] p-7 sm:p-8">
                <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-violet-300/20 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-12 -left-8  h-40 w-40 rounded-full bg-indigo-200/20 blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center rounded-full bg-violet-50 border border-violet-100 px-3.5 py-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600">Result</span>
                  </div>

                  {/* CGPA */}
                  <div className="mt-8">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-[0.15em] mb-2">Current CGPA</p>
                    <AnimatePresence mode="wait">
                      {cgpa ? (
                        <motion.div
                          key={cgpa}
                          initial={{ opacity: 0, y: 14, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0,  scale: 1   }}
                          exit={{ opacity: 0, y: -14 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="flex items-end gap-2"
                        >
                          <span className="text-[5.5rem] sm:text-[6rem] leading-none font-semibold tracking-[-0.06em] bg-gradient-to-br from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                            {cgpa}
                          </span>
                          <span className="mb-4 text-lg font-medium text-gray-300">/ 10</span>
                        </motion.div>
                      ) : (
                        <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-end gap-2">
                          <span className="mb-4 text-sm text-gray-300">
                            {!studentType ? "Pick student type" : "Enter an SGPA"}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Stats */}
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    {[
                      { label: "Type",      value: studentType === "lateral" ? "Lateral" : studentType === "regular" ? "Regular" : "—" },
                      { label: "Semesters", value: studentType ? `${enteredCount} / ${activeSems.length}` : "—" },
                    ].map(({ label, value }) => (
                      <div key={label} className="rounded-[1.2rem] border border-black/[0.04] bg-black/[0.02] px-4 py-3.5">
                        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.12em] mb-1">{label}</p>
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={value}
                            initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="text-base font-semibold tracking-tight text-[#111827]"
                          >
                            {value}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>

                  {/* Percentage */}
                  <AnimatePresence>
                    {cgpa && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 rounded-[1.2rem] border border-black/[0.04] bg-black/[0.02] px-4 py-3.5 flex items-center justify-between">
                          <p className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.12em]">Percentage</p>
                          <p className="text-base font-semibold tracking-tight text-violet-600">{percentage}%</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* CTA */}
                  {/* <motion.button
                    whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.97 }}
                    disabled={!cgpa}
                    onClick={handleDownload}
                    className="
                      mt-7 h-[3.75rem] w-full rounded-[1.6rem]
                      bg-[#111827] text-white text-sm font-semibold
                      shadow-[0_16px_48px_rgba(17,24,39,0.18)]
                      hover:shadow-[0_20px_56px_rgba(17,24,39,0.26)]
                      transition-shadow flex items-center justify-center
                      disabled:opacity-40 disabled:pointer-events-none
                    "
                  >
                    {cgpa ? "Download Result" : `Enter ${activeSems.length - enteredCount} more to save`}
                  </motion.button> */}
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Mobile bottom bar */}
      <AnimatePresence>
        {cgpa && (
          <motion.div
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/80 backdrop-blur-2xl border-t border-white/60 shadow-[0_-12px_40px_rgba(0,0,0,0.08)] px-5 py-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-0.5">CGPA</p>
              <motion.p key={cgpa} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-semibold tracking-[-0.05em] bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent leading-none"
              >
                {cgpa}
              </motion.p>
            </div>
            <div className="flex items-center gap-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-0.5">Sems</p>
                <p className="text-lg font-semibold text-[#111827] leading-none">{enteredCount} / {activeSems.length}</p>
              </div>
              <div className="text-center">
                <p className="text-[14px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-0.5">%</p>
                <p className="text-lg font-semibold text-[#111827] leading-none">{percentage}</p>
              </div>
            </div>
            <svg width="44" height="44" className="-rotate-90 flex-shrink-0">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#ede9fe" strokeWidth="3.5" />
              <motion.circle cx="22" cy="22" r="18" fill="none" stroke="url(#cgpaRing)"
                strokeWidth="3.5" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 18}`}
                animate={{ strokeDashoffset: 2 * Math.PI * 18 * (1 - progress) }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              <defs>
                <linearGradient id="cgpaRing" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offscreen export */}
      <div ref={exportRef} style={{ position: "fixed", left: "-9999px", top: 0, pointerEvents: "none" }}>
        <CGPAExport
          studentType={studentType}
          cgpa={cgpa || "—"}
          percentage={percentage}
          semesterData={exportSemData}
        />
      </div>

    </main>
  );
}