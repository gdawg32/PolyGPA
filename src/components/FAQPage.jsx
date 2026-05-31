import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};

const CATEGORIES = ["All", "Grading", "CGPA", "About"];

const FAQS = [
  {
    category: "Grading",
    q: "What grades are used in the 2021 scheme?",
    a: "The 2021 DTE Kerala scheme uses six passing grades: S (Outstanding, 10 points), A (Excellent, 9), B (Very Good, 8), C (Good, 7), D (Average, 6), E (Pass, 5), and F (Fail, 0). The O grade from older schemes has been replaced by S.",
  },
  {
    category: "Grading",
    q: "How is SGPA calculated?",
    a: "SGPA is calculated as the sum of (grade points × credits) for each subject, divided by the total credits of that semester. Subjects with 0 credits — like Environmental Science or Indian Constitution — are graded but do not contribute to the SGPA calculation.",
  },
  {
    category: "Grading",
    q: "Which subjects don't affect my SGPA?",
    a: "Subjects listed with 0 credits in the syllabus (such as Environmental Science, Indian Constitution, Community Skills in Indian Knowledge System, and Project Management) are mandatory but carry no credit weight. They appear in your marksheet but are excluded from SGPA computation.",
  },
  {
    category: "Grading",
    q: "How do elective subjects work?",
    a: "In semesters with Program Elective groups, you choose one course from the group. Only the course you selected is graded and contributes to your SGPA. Open Elective courses are listed in the syllabus but PolyGPA excludes them from calculation as their credit allocation varies by institution.",
  },
  {
    category: "Grading",
    q: "What is the S6 pathway difference?",
    a: "Semester 6 has two pathways under the 2021 scheme. The Normal Pathway follows the regular subject structure with a Major Project. The Internship Pathway replaces several subjects with a 13.5-credit industry internship. Both lead to the same diploma but have different subject lists and credit totals.",
  },
  {
    category: "CGPA",
    q: "How is CGPA calculated from SGPAs?",
    a: "CGPA is the simple arithmetic mean of your SGPA across all completed semesters. For a Regular student completing all 6 semesters: CGPA = (S1 + S2 + S3 + S4 + S5 + S6) ÷ 6. The CGPA page lets you enter each semester's SGPA individually to compute this.",
  },
  {
    category: "CGPA",
    q: "What is Lateral Entry and how does it affect my CGPA?",
    a: "Lateral Entry (LET) students join directly into Semester 3, skipping S1 and S2. Their CGPA is therefore calculated over 4 semesters (S3 to S6) instead of 6. PolyGPA's CGPA calculator has a dedicated Lateral Entry mode that only asks for S3 through S6.",
  },
  {
    category: "CGPA",
    q: "Can I calculate CGPA if I haven't completed all semesters?",
    a: "Yes. PolyGPA calculates your running CGPA based on however many semesters you've entered. If you've only completed S1 through S4, enter those four values and leave S5 and S6 blank — your current CGPA will be the average of the four you've provided.",
  },
  {
    category: "CGPA",
    q: "How do I convert CGPA to percentage?",
    a: "The standard conversion used by most Kerala Polytechnic institutions is: Percentage = CGPA × 9.5. PolyGPA displays this automatically on the CGPA result card once your CGPA is calculated.",
  },
  {
    category: "About",
    q: "Which scheme and branches does PolyGPA support?",
    a: "PolyGPA supports the 2021 Scheme (REV2021) under the Directorate of Technical Education (DTE), Kerala. Over 25 branches are supported including Computer Engineering, Civil, Mechanical, Electrical, Electronics, and more. Older schemes (2010, 2015) are not currently supported.",
  },
  {
    category: "About",
    q: "Is my data saved anywhere?",
    a: "No. PolyGPA runs entirely in your browser with no backend, database, or server. Nothing you enter is stored, transmitted, or collected. When you close the tab, all entered grades are gone. This is by design — your academic data stays on your device.",
  },
  {
    category: "About",
    q: "The old PolyGPA looked different. What changed?",
    a: "PolyGPA was originally built in 2023 on a Django + HTML + Supabase + Tailwind stack. The current version is a complete rewrite in React + Tailwind with no backend. The rewrite was done to make the app faster, fully client-side, and easier to maintain as the syllabus evolves. Data from the old version is no longer accessible.",
  },
  {
    category: "About",
    q: "Why don't I see my branch in the list?",
    a: "If your branch is missing, it may not yet be added to the current dataset. PolyGPA is actively maintained — reach out via LinkedIn if your branch or a subject is incorrect, and it will be added in the next update.",
  },
];

function AccordionItem({ item, isOpen, onToggle, isLast }) {
  return (
    <div className={`${!isLast ? "border-b border-black/[0.05]" : ""}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-6 px-7 py-5 text-left group"
      >
        <span className={`
          text-[14.5px] font-semibold tracking-tight leading-snug transition-colors duration-200
          ${isOpen ? "text-violet-700" : "text-gray-700 group-hover:text-gray-900"}
        `}>
          {item.q}
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
          className={`
            shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200
            ${isOpen ? "bg-violet-100 text-violet-600" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"}
          `}
        >
          <ChevronDown size={13} strokeWidth={2.5} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{    height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-7 pb-6 text-[14px] leading-[1.75] text-gray-500">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex,      setOpenIndex]      = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = FAQS.filter(f =>
    activeCategory === "All" || f.category === activeCategory
  );

  const toggle = (i) => setOpenIndex(prev => prev === i ? null : i);

  return (
    <section className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 lg:py-28">

     

      {/* Heading + intro row */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
        <motion.h2 custom={0.08} initial="hidden" animate="visible" variants={fadeUp}
          className="font-serif text-[#0f172a] tracking-[-0.05em] leading-[0.9] text-[2.6rem] sm:text-[3.5rem] lg:text-[4.5rem] max-w-xl"
        >
          Questions &<br />
          <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Answers
          </span>
        </motion.h2>

        <motion.p custom={0.14} initial="hidden" animate="visible" variants={fadeUp}
          className="text-[14px] leading-relaxed text-gray-400 max-w-xs lg:text-right lg:mb-1"
        >
          Everything about how PolyGPA works, the 2021 scheme, and grade calculations.
        </motion.p>
      </div>

      {/* Category filter */}
      <motion.div custom={0.18} initial="hidden" animate="visible" variants={fadeUp}
        className="flex items-center gap-2 mb-8 flex-wrap"
      >
        {CATEGORIES.map(cat => {
          const active = activeCategory === cat;
          const count  = cat === "All" ? FAQS.length : FAQS.filter(f => f.category === cat).length;
          return (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.96 }}
              onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-semibold
                border transition-all duration-200
                ${active
                  ? "bg-violet-600 border-violet-600 text-white shadow-[0_4px_16px_-4px_rgba(109,40,217,0.4)]"
                  : "border-black/[0.07] bg-white/60 backdrop-blur-sm text-gray-500 hover:border-violet-200 hover:text-violet-600"}
              `}
            >
              {cat}
              <span className={`
                text-[10px] font-bold px-1.5 py-0.5 rounded-full
                ${active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"}
              `}>
                {count}
              </span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Accordion */}
      <motion.div custom={0.22} initial="hidden" animate="visible" variants={fadeUp}
        className="rounded-[2rem] border border-white/50 bg-white/60 backdrop-blur-2xl shadow-[0_20px_60px_-20px_rgba(109,40,217,0.08)] overflow-hidden"
      >
        <AnimatePresence initial={false}>
          {filtered.map((item, i) => (
            <motion.div
              key={`${activeCategory}-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{    opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AccordionItem
                item={item}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
                isLast={i === filtered.length - 1}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </section>
  );
}