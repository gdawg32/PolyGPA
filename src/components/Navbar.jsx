import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home",             path: "/"        },
  { label: "About",            path: "/about"   },
  { label: "CGPA Calculation", path: "/cgpa"    },
  { label: "FAQ",              path: "/#faq"    },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pillStyle,  setPillStyle]  = useState({ left: 0, width: 0 });

  const btnRefs  = useRef([]);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const activeIndex = navItems.findIndex((n) => n.path === pathname) ?? 0;

  const handleStartNow = () => {
    if (window.location.pathname === "/") {
      document
        .getElementById("branch-selector")
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#branch-selector");
    }
  };

  useEffect(() => {
    const el = btnRefs.current[activeIndex];
    if (!el) return;
    setPillStyle({ left: el.offsetLeft, width: el.offsetWidth });
  }, [activeIndex]);

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="relative z-50 mx-auto max-w-7xl px-4 sm:px-6 pt-5">

      {/* ── Bar ─────────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="
          relative flex items-center justify-between
          rounded-[1.6rem]
          border border-white/50
          bg-white/60 backdrop-blur-2xl
          px-3 py-2.5
          shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08),0_0_0_0.5px_rgba(255,255,255,0.6)_inset]
        "
      >
        {/* inner top sheen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-[1.6rem] bg-gradient-to-r from-transparent via-white/80 to-transparent" />

        {/* Logo ─────────────────────────────────────────── */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleNav("/")}
          className="relative z-10 cursor-pointer px-3 py-1.5"
        >
          <span className="text-[1.35rem] font-semibold tracking-tight text-[#111827] leading-none">
            Poly<span className="text-violet-600">GPA</span><span className="text-gray-400 font-normal">.in</span>
          </span>
        </motion.div>

        {/* Desktop nav ──────────────────────────────────── */}
        <div className="hidden lg:flex items-center">
          <div className="relative flex items-center rounded-[1.2rem] bg-black/[0.025] p-1">

            {/* Sliding pill */}
            <motion.div
              animate={{ left: pillStyle.left, width: pillStyle.width }}
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
              className="
                absolute top-1 h-[calc(100%-8px)]
                rounded-[0.9rem]
                bg-white
                shadow-[0_2px_12px_rgba(0,0,0,0.07)]
                border border-black/[0.04]
                pointer-events-none
              "
              style={{ left: pillStyle.left, width: pillStyle.width }}
            />

            {navItems.map((item, i) => (
              <button
                key={item.label}
                ref={(el) => (btnRefs.current[i] = el)}
                onClick={() => handleNav(item.path)}
                className={`
                  relative z-10 h-10 px-5
                  rounded-[0.9rem]
                  text-[13.5px] font-medium
                  whitespace-nowrap
                  transition-colors duration-200
                  ${i === activeIndex ? "text-violet-700" : "text-gray-500 hover:text-gray-800"}
                `}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* CTA ──────────────────────────────────────────── */}
        <div className="hidden lg:flex relative z-10">
          <motion.button
            onClick={handleStartNow}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 22 }}
            className="
              h-10 px-5 rounded-[1rem]
              bg-[#111827] text-white
              text-[13.5px] font-medium
              shadow-[0_8px_24px_rgba(17,24,39,0.18)]
              hover:shadow-[0_12px_32px_rgba(17,24,39,0.26)]
              transition-shadow duration-200
            "
          >
            Start Now
          </motion.button>
        </div>

        {/* Hamburger ────────────────────────────────────── */}
        <motion.button
          whileTap={{ scale: 0.93 }}
          onClick={() => setMobileOpen((o) => !o)}
          className="
            lg:hidden relative z-10
            h-10 w-10 rounded-[0.9rem]
            border border-black/[0.05]
            bg-white/70
            flex items-center justify-center
            text-gray-600
            shadow-[0_2px_8px_rgba(0,0,0,0.06)]
          "
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "x" : "menu"}
              initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0,   scale: 1   }}
              exit={{    opacity: 0, rotate:  60, scale: 0.7 }}
              transition={{ duration: 0.16 }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </motion.nav>

      {/* ── Mobile menu ─────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mob"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{    opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mt-2"
          >
            <div className="
              rounded-[1.6rem]
              border border-white/50
              bg-white/75 backdrop-blur-2xl
              p-2.5
              shadow-[0_16px_48px_-12px_rgba(0,0,0,0.1),0_0_0_0.5px_rgba(255,255,255,0.6)_inset]
            ">
              {/* top sheen */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-[1.6rem] bg-gradient-to-r from-transparent via-white/80 to-transparent" />

              <div className="flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.label}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNav(item.path)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0  }}
                    transition={{ delay: i * 0.04, duration: 0.18 }}
                    className={`
                      h-11 rounded-[1rem] px-4 text-left
                      text-[13.5px] font-medium
                      transition-colors duration-150
                      ${i === activeIndex
                        ? "bg-violet-50 text-violet-700"
                        : "text-gray-500 hover:bg-black/[0.03] hover:text-gray-800"}
                    `}
                  >
                    {item.label}
                  </motion.button>
                ))}

                <motion.button
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0   }}
                  transition={{ delay: navItems.length * 0.04, duration: 0.18 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleStartNow}
                  className="
                    mt-1 h-11 rounded-[1rem]
                    bg-[#111827] text-white
                    text-[13.5px] font-medium
                    shadow-[0_8px_24px_rgba(17,24,39,0.16)]
                  "
                >
                  Start Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
