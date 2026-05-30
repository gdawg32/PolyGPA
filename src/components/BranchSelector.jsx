import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import branches from "../data/branches.json";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SEMESTERS = ["S1", "S2", "S3", "S4", "S5", "S6"];
const PATHWAYS  = [
  { id: "normal",     label: "Normal",     desc: "Regular semester"  },
  { id: "internship", label: "Internship", desc: "Industry placement" },
];

// ── Segmented control (reusable, matches navbar pill pattern) ─────────────────
function SegmentedControl({ options, value, onChange }) {
  const refs      = useRef([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const idx = options.findIndex(o => o.id === value);
    const el  = refs.current[idx];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value, options]);

  return (
    <div className="relative flex rounded-2xl border border-black/[0.06] bg-black/[0.02] p-1">
      {/* Sliding pill */}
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
          className="relative z-10 flex-1 flex flex-col items-center py-3 px-2 transition-colors"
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

export default function BranchSelector() {
  const navigate = useNavigate();
  const [selectedBranch,   setSelectedBranch]   = useState(branches[0]?.branch_name || "");
  const [selectedSemester, setSelectedSemester] = useState("S1");
  const [selectedPathway,  setSelectedPathway]  = useState("normal");
  const [dropdownOpen,     setDropdownOpen]     = useState(false);
  const [searchQuery,      setSearchQuery]      = useState("");
  const [isMobile,         setIsMobile]         = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (dropdownOpen) {
      setTimeout(() => searchRef.current?.focus(), 80);
      if (isMobile) document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setSearchQuery("");
    }
    return () => { document.body.style.overflow = ""; };
  }, [dropdownOpen, isMobile]);

  const filteredBranches = branches.filter(b =>
    b.branch_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.branch_code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (name) => { setSelectedBranch(name); setDropdownOpen(false); };

  const handleContinue = () => {
    const branch = branches.find(b => b.branch_name === selectedBranch);
    navigate("/calculator", {
      state: {
        branchCode: branch?.branch_code,
        branchName: selectedBranch,
        semester:   selectedSemester,
        pathway:    selectedPathway,
      },
    });
  };

  /* ── Branch list (shared desktop + mobile) ── */
  const BranchList = () => (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-4 pb-3 pt-1 shrink-0">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-black/[0.07] bg-black/[0.02]">
          <Search size={15} className="text-gray-400 shrink-0" />
          <input
            ref={searchRef}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search branch or code…"
            className="flex-1 text-[13px] font-medium text-gray-700 bg-transparent outline-none placeholder:text-gray-400"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")}>
              <X size={14} className="text-gray-400" />
            </button>
          )}
        </div>
      </div>
      <div className="overflow-y-auto flex-1 px-2 pb-3 space-y-0.5">
        {filteredBranches.length === 0 ? (
          <p className="text-center text-[13px] text-gray-400 py-8">
            No results for "{searchQuery}"
          </p>
        ) : filteredBranches.map(branch => {
          const active = selectedBranch === branch.branch_name;
          return (
            <button
              key={branch.branch_code}
              onClick={() => handleSelect(branch.branch_name)}
              className={`
                w-full flex items-center justify-between
                px-4 py-3 rounded-xl text-left transition-colors
                ${active ? "bg-violet-600 text-white" : "text-gray-700 hover:bg-violet-50 hover:text-violet-700"}
              `}
            >
              <span className="text-[13px] font-medium leading-tight pr-3">{branch.branch_name}</span>
              <span className={`text-[10px] font-mono shrink-0 ${active ? "text-violet-200" : "text-gray-400"}`}>
                {branch.branch_code}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="branch-selector" className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 lg:py-28">

      {/* Heading */}
      <motion.h2 custom={0.08} initial="hidden" animate="visible" variants={fadeUp}
        className="font-serif text-[#0f172a] tracking-[-0.05em] leading-[0.9] text-[2.6rem] sm:text-[3.5rem] lg:text-[4.5rem] mb-16 max-w-2xl"
      >
        Choose your<br />
        <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
          branch & sem
        </span>
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* ── LEFT: Branch ── */}
        <motion.div custom={0.14} initial="hidden" animate="visible" variants={fadeUp}
          className="rounded-[2rem] border border-white/50 bg-white/60 backdrop-blur-2xl shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)] p-8 flex flex-col gap-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.3em] text-violet-500 font-medium">Branch</p>
            <span className="text-[11px] text-gray-400 font-medium">{branches.length} available</span>
          </div>

          {/* Trigger */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.99 }}
              onClick={() => setDropdownOpen(true)}
              className="
                w-full flex items-center justify-between
                px-6 py-4 rounded-2xl
                border border-black/[0.06] bg-white/80 backdrop-blur-sm
                shadow-[0_4px_16px_-6px_rgba(0,0,0,0.06)]
                hover:border-violet-200 transition-colors text-left
              "
            >
              <div>
                <p className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-medium mb-0.5">Selected</p>
                <p className="text-[15px] font-semibold text-gray-800 tracking-tight leading-none truncate max-w-[220px]">
                  {selectedBranch}
                </p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gray-100/80 flex items-center justify-center shrink-0 ml-3">
                <ChevronDown size={16} className="text-gray-500" />
              </div>
            </motion.button>

            {/* Desktop dropdown */}
            <AnimatePresence>
              {dropdownOpen && !isMobile && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0,  scale: 1    }}
                    exit={{    opacity: 0, y: 6,  scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute z-50 mt-2 w-full rounded-2xl border border-white/60 bg-white/95 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.14)] pt-3 pb-1 flex flex-col"
                    style={{ maxHeight: 360 }}
                  >
                    <BranchList />
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* S6 Pathway — segmented control */}
          <AnimatePresence>
            {selectedSemester === "S6" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{    opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-violet-500 font-medium">
                      Pathway
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Which applies to you?
                    </p>
                  </div>
                  <SegmentedControl
                    options={PATHWAYS}
                    value={selectedPathway}
                    onChange={setSelectedPathway}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── RIGHT: Semester + CTA ── */}
        <motion.div custom={0.2} initial="hidden" animate="visible" variants={fadeUp}
          className="flex flex-col gap-5"
        >
          {/* Semester */}
          <div className="rounded-[2rem] border border-white/50 bg-white/60 backdrop-blur-2xl shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)] p-8">
            <div className="flex items-center justify-between mb-5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-violet-500 font-medium">Semester</p>
              <span className="text-[11px] text-gray-400 font-medium">{SEMESTERS.length} available</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6 gap-2.5">
              {SEMESTERS.map(sem => {
                const active = selectedSemester === sem;
                return (
                  <motion.button
                    key={sem}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedSemester(sem)}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`
                      flex flex-col items-center justify-center
                      h-[72px] rounded-2xl border transition-all
                      ${active
                        ? "border-violet-500 bg-violet-600 text-white shadow-[0_8px_24px_-8px_rgba(109,40,217,0.4)]"
                        : "border-black/[0.06] bg-white/70 text-gray-700 hover:border-violet-200 hover:bg-violet-50/50"}
                    `}
                  >
                    <span className={`text-[8px] uppercase tracking-[0.25em] font-medium ${active ? "text-violet-200" : "text-gray-400"}`}>
                      Sem
                    </span>
                    <span className="text-[1.6rem] font-semibold tracking-tight leading-none mt-1">
                      {sem.replace("S", "")}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Summary + CTA */}
          <div className="rounded-[2rem] border border-white/50 bg-white/60 backdrop-blur-2xl shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)] p-8 flex flex-col gap-6">

            {/* Summary rows */}
            <div className="space-y-3">
              <div className="flex items-center justify-between py-3 border-b border-black/[0.04]">
                <span className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">Branch</span>
                <span className="text-[13px] font-semibold text-gray-800 tracking-tight text-right max-w-[180px] truncate">
                  {selectedBranch}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-black/[0.04]">
                <span className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">Semester</span>
                <span className="text-[13px] font-semibold text-violet-600 tracking-tight">
                  {selectedSemester}
                </span>
              </div>
              {selectedSemester === "S6" && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex items-center justify-between py-3"
                >
                  <span className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">Pathway</span>
                  <span className="text-[13px] font-semibold text-violet-600 tracking-tight capitalize">
                    {selectedPathway}
                  </span>
                </motion.div>
              )}
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.01, y: -1, boxShadow: "0 20px 40px rgba(17,24,39,0.18)" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="
                group relative overflow-hidden
                h-14 w-full rounded-full
                bg-[#111827] text-white font-medium tracking-wide
                flex items-center justify-center gap-3
              "
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute -left-20 top-0 h-full w-20 bg-white/10 skew-x-[-20deg] group-hover:left-[120%] transition-all duration-1000" />
              </div>
              <span className="relative z-10 text-[15px]">Calculate SGPA</span>
              <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }} className="relative z-10">
                <ArrowRight size={17} />
              </motion.div>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ── Mobile bottom sheet ── */}
      <AnimatePresence>
        {dropdownOpen && isMobile && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDropdownOpen(false)}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-[2rem] border-t border-white/50 bg-white/95 backdrop-blur-2xl shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.15)] flex flex-col"
              style={{ maxHeight: "82vh" }}
            >
              <div className="shrink-0 flex flex-col items-center pt-3 pb-4 px-5 border-b border-black/[0.05]">
                <div className="w-10 h-1 rounded-full bg-gray-300 mb-4" />
                <div className="w-full flex items-center justify-between">
                  <p className="text-[13px] font-semibold text-gray-800">Select Branch</p>
                  <button
                    onClick={() => setDropdownOpen(false)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <X size={15} className="text-gray-500" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-hidden flex flex-col pt-3">
                <BranchList />
              </div>
              <div className="shrink-0 h-6" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
}