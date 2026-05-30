export default function CGPAExport({ studentType = "regular", cgpa = "—", percentage = "0.0", semesterData = [] }) {

  const typeLabel  = studentType === "lateral" ? "Lateral Entry" : "Regular";
  const semRange   = studentType === "lateral" ? "S3 – S6" : "S1 – S6";
  const gradeLabel = (() => {
    const n = parseFloat(cgpa);
    if (isNaN(n))   return "";
    if (n >= 9.5)   return "Outstanding";
    if (n >= 8.5)   return "Excellent";
    if (n >= 7.5)   return "Very Good";
    if (n >= 6.5)   return "Good";
    if (n >= 5.5)   return "Above Average";
    return "Pass";
  })();

  return (
    <div style={{ width: 860, background: "#f8f7fc", padding: 36, fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <div style={{ background: "#ffffff", borderRadius: 28, overflow: "hidden" }}>

        {/* ── Header ── */}
        <div style={{ padding: "44px 52px 40px", borderBottom: "1px solid #f1f0f8" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>

            {/* Left */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.3em", textTransform: "uppercase", color: "#7c3aed" }}>
                PolyGPA.in
              </div>
              <div style={{ marginTop: 28 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", letterSpacing: "-0.01em" }}>
                  {typeLabel} Diploma · DTE Kerala
                </div>
                <div style={{ marginTop: 4, fontSize: 12, color: "#9ca3af", letterSpacing: "0.05em" }}>
                  2021 Scheme · {semRange}
                </div>
              </div>
            </div>

            {/* Right: CGPA */}
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#9ca3af" }}>
                Cumulative GPA
              </div>
              <div style={{ marginTop: 6, fontSize: 96, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.04em", color: "#0f172a" }}>
                {cgpa}
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 12, marginTop: 8 }}>
                <div style={{ fontSize: 12, color: "#9ca3af" }}>out of 10.00</div>
                {gradeLabel && (
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#7c3aed", background: "#f5f3ff", borderRadius: 100, padding: "4px 12px" }}>
                    {gradeLabel}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* ── Stats strip ── */}
        <div style={{ display: "flex", borderBottom: "1px solid #f1f0f8" }}>
          {[
            { label: "Percentage Equivalent", value: `${percentage}%` },
            { label: "Semesters Completed",    value: semesterData.length  },
            { label: "Student Category",       value: typeLabel            },
          ].map((item, i) => (
            <div key={item.label} style={{
              flex: 1,
              padding: "24px 28px",
              borderRight: i < 2 ? "1px solid #f1f0f8" : "none",
            }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#9ca3af" }}>
                {item.label}
              </div>
              <div style={{ marginTop: 8, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: "#111827" }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* ── Semester breakdown ── */}
        <div style={{ padding: "8px 0" }}>

          {/* Column headers */}
          <div style={{ display: "flex", alignItems: "center", padding: "12px 52px", gap: 16 }}>
            <div style={{ width: 40, fontSize: 9, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d1d5db" }}>
              Sem
            </div>
            <div style={{ flex: 1, fontSize: 9, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d1d5db" }}>
              Semester
            </div>
            <div style={{ width: 180, fontSize: 9, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d1d5db" }}>
              Performance
            </div>
            <div style={{ width: 72, fontSize: 9, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d1d5db", textAlign: "right" }}>
              SGPA
            </div>
          </div>

          {semesterData.map((sem, i) => {
            const pct = (sem.sgpa / 10) * 100;
            const isLast = i === semesterData.length - 1;
            return (
              <div key={sem.id} style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "16px 52px",
                borderTop: "1px solid #f8f7fc",
                background: i % 2 === 0 ? "#ffffff" : "#fdfcff",
              }}>
                <div style={{ width: 40, fontSize: 11, fontWeight: 700, color: "#7c3aed", fontFamily: "monospace" }}>
                  {sem.id}
                </div>
                <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: "#111827", letterSpacing: "-0.01em" }}>
                  {sem.label}
                </div>
                {/* Bar */}
                <div style={{ width: 180, height: 6, background: "#f1f0f8", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: "#7c3aed", borderRadius: 999 }} />
                </div>
                <div style={{ width: 72, textAlign: "right", fontSize: 18, fontWeight: 800, letterSpacing: "-0.03em", color: "#111827" }}>
                  {Number(sem.sgpa).toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Footer ── */}
        <div style={{ borderTop: "1px solid #f1f0f8", padding: "24px 52px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>
            Generated by PolyGPA · polygpa.in · For DTE Kerala Polytechnic students
          </div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "#7c3aed" }}>
            PolyGPA.in
          </div>
        </div>

      </div>
    </div>
  );
}