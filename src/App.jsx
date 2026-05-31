import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BranchSelector from "./components/BranchSelector";
import About from "./components/About";
import CalculatorPage from "./pages/CalculatorPage";
import CGPAPage from "./pages/CGPAPage";
import FAQPage from "./components/FAQPage";
import NotFound from "./pages/NotFound";

function Background() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-[-10%] right-[-5%] h-[700px] w-[700px] rounded-full bg-purple-300/20 blur-[120px]" />
      <div className="absolute bottom-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-200/20 blur-[120px]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
        style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
      />
    </div>
  );
}

function Layout() {
  return (
    <main className="relative min-h-screen bg-[#fcfdff] font-sans text-[#111827]">
      <Background />
      <div className="relative z-10">
        <div className="px-4 pt-3 md:px-8">
          <Navbar />
        </div>
        <Outlet />
      </div>
    </main>
  );
}

function LandingPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#branch-selector") {
      setTimeout(() => {
        document
          .getElementById("branch-selector")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <BranchSelector />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/cgpa" element={<CGPAPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}