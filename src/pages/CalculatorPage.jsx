import { useMemo, useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation, Link } from "react-router-dom";
import * as htmlToImage from "html-to-image";
import { ChevronDown } from "lucide-react";
import ResultExportCard from "../components/ResultCardExport";
import useDocumentTitle from "../hooks/useDocumentTitle";


const syllabusModules = import.meta.glob("/src/data/syllabus/*.json");

const grades      = ["S", "A", "B", "C", "D", "E", "F"];
const gradePoints = { S: 10, A: 9, B: 8, C: 7, D: 6, E: 5, F: 0 };

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.75, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── GRADE DROPDOWN ──────────────────────────────────────────────────────────

function GradeDropdown({ value, onChange, compact = false }) {
  const [open, setOpen]     = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef          = useRef(null);
  const panelRef            = useRef(null);

  const reposition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect   = triggerRef.current.getBoundingClientRect();
    const panelH = grades.length * 44 + 16;
    const below  = window.innerHeight - rect.bottom;
    setCoords({
      left: rect.right - 148,
      top:  below < panelH + 12
              ? rect.top  + window.scrollY - panelH - 8
              : rect.bottom + window.scrollY + 8,
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (!triggerRef.current?.contains(e.target) && !panelRef.current?.contains(e.target))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", () => setOpen(false));
    return () => {
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", () => setOpen(false));
    };
  }, [open, reposition]);

  const handleOpen = () => { reposition(); setOpen(o => !o); };

  return (
    <>
      <motion.button
        ref={triggerRef}
        whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}
        onClick={handleOpen}
        className={`
          flex-shrink-0 focus:outline-none flex items-center justify-center transition-all duration-200
          ${compact
            ? "h-7 w-7 rounded-full bg-black/[0.04] hover:bg-violet-100 text-gray-400 hover:text-violet-600"
            : `h-10 min-w-[88px] px-3 rounded-2xl border gap-2 text-sm font-semibold
               ${value
                 ? "bg-violet-50 border-violet-300/60 text-violet-600"
                 : "bg-white/50 border-white/60 text-gray-400"}`}
        `}
      >
        {compact ? (
          <ChevronDown size={13} strokeWidth={2.5} />
        ) : (
          <>
            <span>{value ?? "Grade"}</span>
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.22 }} style={{ display: "flex" }}>
              <ChevronDown size={14} strokeWidth={2.5} />
            </motion.span>
          </>
        )}
      </motion.button>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={panelRef}
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0,  scale: 1    }}
              exit={{    opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              style={{ position: "absolute", top: coords.top, left: coords.left, width: 148, zIndex: 9999 }}
              className="rounded-[1.4rem] border border-white/70 bg-white/95 backdrop-blur-2xl shadow-[0_20px_60px_-10px_rgba(109,40,217,0.18)] p-2"
            >
              {grades.map((g, i) => {
                const active = value === g;
                return (
                  <motion.button
                    key={g}
                    initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.025 }}
                    onClick={() => { onChange(g); setOpen(false); }}
                    className={`
                      w-full h-10 px-3 rounded-xl flex items-center justify-between
                      text-sm font-semibold transition-all duration-150
                      ${active ? "bg-violet-600 text-white shadow-sm" : "text-gray-600 hover:bg-violet-50 hover:text-violet-600"}
                    `}
                  >
                    <span>{g}</span>
                    <span className={`text-xs font-medium ${active ? "opacity-70" : "text-gray-400"}`}>
                      {gradePoints[g]}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

// ─── ELECTIVE ROW ─────────────────────────────────────────────────────────────

function ElectiveRow({ groupKey, subject, selectedGrades, setGrade, onSelect, electiveSelection, isLast }) {
  const [pickerOpen, setPickerOpen] = useState(false);

  const selectedCourse = subject.courses.find(c => c.course_code === electiveSelection);
  const grade          = electiveSelection ? selectedGrades[electiveSelection] : null;
  const filled         = !!grade;

  const handlePick = (code) => {
    // Clear old grade when switching
    if (electiveSelection && electiveSelection !== code) setGrade(electiveSelection, undefined);
    onSelect(groupKey, code);
    setPickerOpen(false);
  };

  const handleChange = () => {
    if (electiveSelection) setGrade(electiveSelection, undefined);
    onSelect(groupKey, null);
    setPickerOpen(true);
  };

  return (
    <div className={!isLast ? "border-b border-black/[0.05]" : ""}>

      {/* ── Main row ── */}
      <div className="relative flex items-center gap-3 sm:gap-5 px-5 sm:px-6" style={{ minHeight: "72px" }}>

        {/* Filled wash */}
        <AnimatePresence>
          {filled && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(90deg, rgba(237,233,254,0.55) 0%, rgba(237,233,254,0.15) 60%, transparent 100%)" }}
            />
          )}
        </AnimatePresence>

        {/* E marker */}
        <span className="relative z-10 flex-shrink-0 w-5 text-right leading-none select-none text-[11px] font-semibold text-violet-400">
          E
        </span>

        {/* Info */}
        <div className="relative z-10 flex-1 min-w-0 py-5">
          {selectedCourse ? (
            <>
              <p className={`text-sm sm:text-[0.9375rem] font-semibold tracking-tight truncate leading-tight transition-colors duration-300 ${filled ? "text-[#111827]" : "text-gray-400"}`}>
                {selectedCourse.course_name}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[11px] text-gray-400 font-mono tracking-wide">
                  {selectedCourse.course_code}
                  <span className="font-sans mx-1.5 text-gray-300">·</span>
                  {selectedCourse.credits} cr
                </p>
                <button
                  onClick={handleChange}
                  className="text-[10px] text-violet-400 hover:text-violet-600 font-medium transition-colors leading-none"
                >
                  change
                </button>
              </div>
            </>
          ) : (
            <button
              onClick={() => setPickerOpen(o => !o)}
              className="flex items-center gap-2 text-left"
            >
              <div>
                <p className="text-[9px] uppercase tracking-[0.25em] text-violet-500 font-semibold">
                  Program Elective
                </p>
                <p className="text-sm text-gray-400 font-medium mt-0.5">
                  Select one course
                </p>
              </div>
              <motion.div animate={{ rotate: pickerOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={14} className="text-violet-400" />
              </motion.div>
            </button>
          )}
        </div>

        {/* Grade */}
        <div className="relative z-10 flex-shrink-0 flex items-center">
          {selectedCourse && (
            filled ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <motion.p
                    key={grade}
                    initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="text-xl font-bold tracking-tight text-[#111827] leading-none"
                  >
                    {grade}
                  </motion.p>
                  <motion.p
                    key={`pts-${grade}`}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.05 }}
                    className="text-[10px] text-gray-400 font-medium mt-0.5 leading-none"
                  >
                    {gradePoints[grade]} pts
                  </motion.p>
                </div>
                <GradeDropdown value={grade} onChange={(g) => setGrade(electiveSelection, g)} compact />
              </div>
            ) : (
              <GradeDropdown value={grade} onChange={(g) => setGrade(electiveSelection, g)} />
            )
          )}
        </div>
      </div>

      {/* ── Inline course picker ── */}
      <AnimatePresence>
        {pickerOpen && !selectedCourse && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{    height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-4 pt-1 space-y-2">
              {subject.courses.map((course) => (
                <motion.button
                  key={course.course_code}
                  whileHover={{ x: 2 }} whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onClick={() => handlePick(course.course_code)}
                  className="
                    w-full flex items-center justify-between
                    px-4 py-3 rounded-2xl text-left
                    border border-black/[0.06] bg-white/70
                    hover:border-violet-200 hover:bg-violet-50/40
                    transition-colors
                  "
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-[13px] font-semibold text-gray-800 leading-tight truncate">
                      {course.course_name}
                    </p>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{course.course_code}</p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-violet-50 border border-violet-100 px-3 py-1.5 text-xs font-semibold text-violet-600">
                    {course.credits} cr
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── NORMAL SUBJECT ROW ───────────────────────────────────────────────────────

function SubjectRow({ subject, index, grade, setGrade, isLast }) {
  const filled = !!grade;
  return (
    <div
      className={`relative flex items-center gap-3 sm:gap-5 px-5 sm:px-6 transition-all duration-500 ${!isLast ? "border-b border-black/[0.05]" : ""}`}
      style={{ minHeight: "72px" }}
    >
      <AnimatePresence>
        {filled && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(90deg, rgba(237,233,254,0.55) 0%, rgba(237,233,254,0.15) 60%, transparent 100%)" }}
          />
        )}
      </AnimatePresence>

      {/* Index */}
      <span className="relative z-10 flex-shrink-0 font-serif text-[11px] text-gray-300 select-none w-5 text-right leading-none" style={{ fontVariantNumeric: "tabular-nums" }}>
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Info */}
      <div className="relative z-10 flex-1 min-w-0 py-5">
        <p className={`text-sm sm:text-[0.9375rem] font-semibold tracking-tight truncate leading-tight transition-colors duration-300 ${filled ? "text-[#111827]" : "text-gray-400"}`}>
          {subject.name}
        </p>
        <p className="mt-0.5 text-[11px] text-gray-400 font-mono tracking-wide">
          {subject.code}
          <span className="font-sans mx-1.5 text-gray-300">·</span>
          {subject.credits} cr
        </p>
      </div>

      {/* Grade */}
      <div className="relative z-10 flex-shrink-0 flex items-center">
        {filled ? (
          <div className="flex items-center gap-3">
            <div className="text-right">
              <motion.p
                key={grade}
                initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="text-xl font-bold tracking-tight text-[#111827] leading-none"
              >
                {grade}
              </motion.p>
              <motion.p
                key={`pts-${grade}`}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="text-[10px] text-gray-400 font-medium mt-0.5 leading-none"
              >
                {gradePoints[grade]} pts
              </motion.p>
            </div>
            <GradeDropdown value={grade} onChange={(g) => setGrade(subject.id, g)} compact />
          </div>
        ) : (
          <GradeDropdown value={grade} onChange={(g) => setGrade(subject.id, g)} />
        )}
      </div>
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function CalculatorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { branchCode, branchName, semester, pathway } = location.state || {};

  const [subjects,           setSubjects]           = useState([]);
  const [selectedGrades,     setSelectedGrades]     = useState({});
  const [electiveSelections, setElectiveSelections] = useState({}); // groupKey → course_code

  const exportRef = useRef(null);
  useDocumentTitle("PolyGPA - SGPA Calculator");


  // ── Load syllabus ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!branchCode) return;
    const load = async () => {
      try {
        const path     = `/src/data/syllabus/${branchCode.toUpperCase()}_REV2021.json`;
        const importer = syllabusModules[path];
        if (!importer) { console.error("No syllabus:", path); return; }
        const mod      = await importer();
        const syllabus = mod.default;

        let raw = [];
        if (semester !== "S6") {
          raw = syllabus.semesters[semester.replace("S", "")] || [];
        } else {
          raw = pathway === "internship"
            ? syllabus.semesters["6"].internship_pathway || []
            : syllabus.semesters["6"].normal_pathway     || [];
        }

        setSubjects(raw.map((s, i) => ({
          ...s,
          id:   s.course_code || `subject-${i}`,
          name: s.course_name,
          code: s.course_code,
        })));
      } catch (e) { console.error("Syllabus load failed", e); }
    };
    load();
  }, [branchCode, semester, pathway]);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const setGrade   = (id, g)             => setSelectedGrades(p => ({ ...p, [id]: g }));
  const onSelect   = (groupKey, code)    => setElectiveSelections(p => ({ ...p, [groupKey]: code }));
  const reset      = ()                  => { setSelectedGrades({}); setElectiveSelections({}); };

  const isOpenElective = (sub) =>
    sub.type === "elective_group" && sub.courses.every(c => c.category === "Open Elective course");

  // ── Derived stats ──────────────────────────────────────────────────────────
  const { totalSubjects, filledCount, totalCredits } = useMemo(() => {
    let total = 0, filled = 0, credits = 0;
    subjects.forEach((sub, i) => {
      if (sub.type === "elective_group") {
        if (isOpenElective(sub)) {

              total++;

              credits += 4;

              if (
                selectedGrades[`open-elective-${i}`]
              ) {
                filled++;
              }

              return;
            }            
        total++;
        const selCode = electiveSelections[`elective-${i}`];
        if (selCode && selectedGrades[selCode]) {
          filled++;
          const course = sub.courses.find(c => c.course_code === selCode);
          credits += course?.credits || 0;
        }
      } else {
        total++;
        credits += sub.credits || 0;
        if (selectedGrades[sub.id]) filled++;
      }
    });
    return { totalSubjects: total, filledCount: filled, totalCredits: credits };
  }, [subjects, selectedGrades, electiveSelections]);

  const allFilled = filledCount === totalSubjects && totalSubjects > 0;
  const progress  = totalSubjects > 0 ? filledCount / totalSubjects : 0;

  const sgpa = useMemo(() => {
    if (!allFilled) return null;
    let pts = 0, cr = 0;
    subjects.forEach((sub, i) => {
      if (sub.type === "elective_group") {
        if (isOpenElective(sub)) {

            const grade =
              selectedGrades[`open-elective-${i}`];

            if (grade) {

              pts +=
                gradePoints[grade] * 4;

              cr += 4;

            }

            return;
          }
        const selCode = electiveSelections[`elective-${i}`];
        if (selCode && selectedGrades[selCode]) {
          const course = sub.courses.find(c => c.course_code === selCode);
          pts += gradePoints[selectedGrades[selCode]] * (course?.credits || 0);
          cr  += course?.credits || 0;
        }
      } else {
        pts += gradePoints[selectedGrades[sub.id]] * (sub.credits || 0);
        cr  += sub.credits || 0;
      }
    });
    return cr > 0 ? (pts / cr).toFixed(2) : null;
  }, [allFilled, subjects, selectedGrades, electiveSelections]);

  const percentage = sgpa ? (parseFloat(sgpa) * 9.5).toFixed(1) : "0.0";

  const distribution = useMemo(() => {
    const dist = {};
    // Only count grades from non-open-elective subjects
    subjects.forEach((sub, i) => {
      if (sub.type === "elective_group") {
        if (isOpenElective(sub)) {

          const grade =
            selectedGrades[`open-elective-${i}`];

          if (grade) {

            dist[grade] =
              (dist[grade] || 0) + 1;

          }

          return;
        }
        const selCode = electiveSelections[`elective-${i}`];
        if (selCode && selectedGrades[selCode]) dist[selectedGrades[selCode]] = (dist[selectedGrades[selCode]] || 0) + 1;
      } else {
        const g = selectedGrades[sub.id];
        if (g) dist[g] = (dist[g] || 0) + 1;
      }
    });
    return grades.filter(g => dist[g]).map(g => ({ grade: g, count: dist[g] }));
  }, [subjects, selectedGrades, electiveSelections]);

  // ── Export ─────────────────────────────────────────────────────────────────
  const handleExport = async () => {
    if (!exportRef.current) return;
    try {
      const dataUrl = await htmlToImage.toPng(exportRef.current, { pixelRatio: 2, cacheBust: true });
      const a       = document.createElement("a");
      a.download    = "polygpa-result.png";
      a.href        = dataUrl;
      a.click();
    } catch (e) { console.error(e); }
  };

  // ── Render a row ───────────────────────────────────────────────────────────
  // Build visible list (skip open electives) to get correct "last" index
  const visibleSubjects = subjects
    .map((sub, i) => ({ sub, i }))

  return (
    <main className="relative min-h-screen bg-[#fcfdff] overflow-x-hidden">

      

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 h-[700px] w-[700px] rounded-full bg-violet-300/20 blur-[130px]" />
        <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-indigo-200/25 blur-[110px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-purple-100/30 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(to right,#6d28d9 1px,transparent 1px),linear-gradient(to bottom,#6d28d9 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* ── LEFT ──────────────────────────────────────────────────────── */}
          <div className="lg:col-span-7">

            {/* Heading */}
            <motion.div custom={0.05} initial="hidden" animate="visible" variants={fadeUp}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-gradient-to-r from-violet-500 to-transparent" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-medium">
                  {branchName} · {semester}
                </span>
              </div>
              <h1 className="font-serif tracking-[-0.065em] leading-[0.95] text-[#111827] text-[2.8rem] sm:text-[4rem] lg:text-[4.5rem]">
                Grade entry<br />
                <span className="bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
                  SGPA Calculator
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-500">
                Pick a grade for each subject. Your SGPA updates as you go.
              </p>
            </motion.div>

           {/* Progress strip */}
            <motion.div custom={0.18} initial="hidden" animate="visible" variants={fadeUp} className="mt-8 mb-7">
              <div className="flex items-center justify-between gap-4">

                {/* Subject pips */}
                <div className="flex items-center gap-2">
                  {subjects.map((subject, i) => {
                    const done = !!selectedGrades[subject.id];
                    return (
                      <div key={subject.id} className="flex flex-col items-center gap-1.5">
                        <motion.div
                          animate={{
                            backgroundColor: done ? "#7c3aed" : "transparent",
                            borderColor:     done ? "#7c3aed" : "#d1d5db",
                          }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="h-2 w-2 rounded-full border"
                          style={{ backgroundColor: "transparent" }}
                        />
                        <span className="text-[9px] font-mono text-gray-300 leading-none">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Count */}
                <span className="flex-shrink-0 text-[11px] font-medium tabular-nums text-gray-400">
                  {filledCount}
                  <span className="text-gray-300 mx-0.5">/</span>
                  {totalSubjects}
                </span>

              </div>
            </motion.div>

            {/* Subject sheet */}
            <motion.div
              custom={0.12} initial="hidden" animate="visible" variants={fadeUp}
              className="rounded-[1.75rem] border border-white/60 bg-white/60 backdrop-blur-2xl overflow-hidden shadow-[0_12px_48px_-12px_rgba(0,0,0,0.08)]"
            >
              {visibleSubjects.map(({ sub, i }, visIndex) => {
                const isLast = visIndex === visibleSubjects.length - 1;

                if (sub.type === "elective_group") {

                  // OPEN ELECTIVE
                  if (isOpenElective(sub)) {

                    const grade =
                      selectedGrades[`open-elective-${i}`];

                    return (
                      <motion.div
                        key={`open-elective-${i}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.08 + visIndex * 0.05,
                        }}
                      >
                        <div
                          className={`
                            relative flex items-center
                            gap-3 sm:gap-5
                            px-5 sm:px-6
                            transition-all duration-500
                            ${
                              !isLast
                                ? "border-b border-black/[0.05]"
                                : ""
                            }
                          `}
                          style={{ minHeight: "72px" }}
                        >

                          {/* WASH */}
                          <AnimatePresence>
                            {grade && (
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="
                                  absolute inset-0
                                  pointer-events-none
                                "
                                style={{
                                  background:
                                    "linear-gradient(90deg, rgba(237,233,254,0.55) 0%, rgba(237,233,254,0.15) 60%, transparent 100%)",
                                }}
                              />
                            )}
                          </AnimatePresence>

                          {/* OE */}
                          <span
                            className="
                              relative z-10 flex-shrink-0
                              w-5 text-right leading-none
                              select-none text-[11px]
                              font-semibold text-violet-400
                            "
                          >
                            OE
                          </span>

                          {/* INFO */}
                          <div className="
                            relative z-10
                            flex-1 min-w-0 py-5
                          ">
                            <p className={`
                              text-sm sm:text-[0.9375rem]
                              font-semibold tracking-tight
                              leading-tight transition-colors duration-300
                              ${
                                grade
                                  ? "text-[#111827]"
                                  : "text-gray-400"
                              }
                            `}>
                              Open Elective
                            </p>

                            <p className="
                              mt-0.5 text-[11px]
                              text-gray-400
                              font-mono tracking-wide
                            ">
                              4 cr
                            </p>
                          </div>

                          {/* GRADE */}
                          <div className="
                            relative z-10
                            flex-shrink-0 flex items-center
                          ">
                            {grade ? (
                              <div className="
                                flex items-center gap-3
                              ">
                                <div className="text-right">
                                  <motion.p
                                    key={grade}
                                    initial={{
                                      opacity: 0,
                                      y: -6,
                                    }}
                                    animate={{
                                      opacity: 1,
                                      y: 0,
                                    }}
                                    transition={{
                                      duration: 0.25,
                                      ease: [
                                        0.22,
                                        1,
                                        0.36,
                                        1,
                                      ],
                                    }}
                                    className="
                                      text-xl font-bold
                                      tracking-tight
                                      text-[#111827]
                                      leading-none
                                    "
                                  >
                                    {grade}
                                  </motion.p>

                                  <motion.p
                                    key={`pts-${grade}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{
                                      duration: 0.3,
                                      delay: 0.05,
                                    }}
                                    className="
                                      text-[10px]
                                      text-gray-400
                                      font-medium
                                      mt-0.5 leading-none
                                    "
                                  >
                                    {gradePoints[grade]} pts
                                  </motion.p>
                                </div>

                                <GradeDropdown
                                  value={grade}
                                  onChange={(g) =>
                                    setGrade(
                                      `open-elective-${i}`,
                                      g
                                    )
                                  }
                                  compact
                                />
                              </div>
                            ) : (
                              <GradeDropdown
                                value={grade}
                                onChange={(g) =>
                                  setGrade(
                                    `open-elective-${i}`,
                                    g
                                  )
                                }
                              />
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  }

                  // PROGRAM ELECTIVE
                  return (
                    <motion.div
                      key={`elective-${i}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + visIndex * 0.05,
                      }}
                    >
                      <ElectiveRow
                        groupKey={`elective-${i}`}
                        subject={sub}
                        selectedGrades={selectedGrades}
                        setGrade={setGrade}
                        onSelect={onSelect}
                        electiveSelection={
                          electiveSelections[`elective-${i}`]
                        }
                        isLast={isLast}
                      />
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={sub.id}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.08 + visIndex * 0.05 }}
                  >
                    <SubjectRow
                      subject={sub}
                      index={visIndex}
                      grade={selectedGrades[sub.id]}
                      setGrade={setGrade}
                      isLast={isLast}
                    />
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Reset */}
            {filledCount > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 flex justify-end">
                <button
                  onClick={reset}
                  className="text-[12px] font-medium text-gray-400 hover:text-gray-600 transition-colors"
                >
                  Reset all grades
                </button>
              </motion.div>
            )}
          </div>

          {/* ── RIGHT — Result card ───────────────────────────────────────── */}
          <div className="lg:col-span-5 mb-12">
            <motion.div custom={0.25} initial="hidden" animate="visible" variants={fadeUp} className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/65 bg-white/65 backdrop-blur-2xl shadow-[0_30px_80px_-20px_rgba(109,40,217,0.14)] p-7 sm:p-8">
                <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-violet-300/20 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-indigo-200/20 blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 border border-violet-100 px-3.5 py-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600">Result</span>
                    
                  </div>

                  {/* SGPA */}
                  <div className="mt-8">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-[0.15em] mb-2">Current SGPA</p>
                    <AnimatePresence mode="wait">
                      {allFilled ? (
                        <motion.div
                          key={sgpa}
                          initial={{ opacity: 0, y: 14, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0,  scale: 1   }}
                          exit={{ opacity: 0, y: -14 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="flex items-end gap-2"
                        >
                          <span className="text-[5rem] sm:text-[6rem] leading-none font-semibold tracking-[-0.06em] bg-linear-to-br from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                            {sgpa}&nbsp;
                          </span>
                          <span className="mb-4 text-lg font-sm text-gray-300">/ 10</span>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="empty"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="flex items-end gap-5"
                        >
                          <span className="mb-4 text-lg font-medium text-gray-300">{totalSubjects - filledCount} left</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  

                  <div className="mt-8 flex items-center justify-center gap-10 pt-4">
                    <div className="text-center">
                      <p className="text-3xl font-bold tracking-tight text-slate-900">
                        {totalCredits || "—"}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">
                        Total Credits
                      </p>
                    </div>

                    <div className="h-12 w-px bg-slate-200" />

                    <div className="text-center">
                      <p className="text-3xl font-bold tracking-tight text-slate-900">
                        {totalSubjects}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">
                        Subjects
                      </p>
                    </div>
                  </div>
          
                  {/* Save CTA */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.97 }}
                    disabled={!allFilled}
                    onClick={handleExport}
                    className="
                      mt-7 h-[3.75rem] w-full rounded-[1.6rem]
                      bg-[#111827] text-white text-sm font-semibold
                      shadow-[0_16px_48px_rgba(17,24,39,0.18)]
                      hover:shadow-[0_20px_56px_rgba(17,24,39,0.26)]
                      transition-shadow flex items-center justify-center gap-2
                      disabled:opacity-40 disabled:pointer-events-none,
                      mb-12
                    "
                  >
                    {allFilled ? "Save Result" : `Grade ${totalSubjects - filledCount} more to save`}
                  </motion.button>
                  
                  <Link
                    to="/cgpa"
                    className="mt-3 text-xs uppercase tracking-[0.15em] text-violet-600 hover:text-violet-700 transition-colors"
                  >
                    Calculate CGPA →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* ── MOBILE BOTTOM BAR ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {filledCount > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/80 backdrop-blur-2xl border-t border-white/60 shadow-[0_-12px_40px_rgba(0,0,0,0.08)] px-5 py-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-0.5">SGPA</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={sgpa || "empty"}
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="text-3xl font-semibold tracking-[-0.05em] bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent leading-none"
                >
                  {allFilled ? sgpa : ""}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm">
              <div>
                <span className="text-slate-500">Branch</span>
                <p className="font-semibold text-slate-900">{branchCode}</p>
              </div>

              <div className="h-8 w-px bg-slate-200" />

              <div>
                <span className="text-slate-500">Semester</span>
                <p className="font-semibold text-slate-900">{semester}</p>
              </div>
            </div>

            <svg width="44" height="44" className="-rotate-90 flex-shrink-0">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#ede9fe" strokeWidth="3.5" />
              <motion.circle
                cx="22" cy="22" r="18" fill="none" stroke="url(#mobRing)"
                strokeWidth="3.5" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 18}`}
                animate={{ strokeDashoffset: 2 * Math.PI * 18 * (1 - progress) }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              <defs>
                <linearGradient id="mobRing" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offscreen export */}
      <div style={{ position: "fixed", left: "-9999px", top: 0 }}>
        <div ref={exportRef}>
          <ResultExportCard
            semester={semester}
            sgpa={sgpa}
            percentage={percentage}
            totalCredits={totalCredits}
            subjects={subjects}
            grades={selectedGrades}
          />
        </div>
      </div>

    </main>
  );
}