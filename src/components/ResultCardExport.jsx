export default function ResultExportCard({
  semester    = "Semester 4",
  sgpa        = "8.72",
  totalCredits = 22,
  subjects    = [],
  grades      = {},
}) {
  // Only render subjects that have a grade assigned and a name
  const filled = subjects.filter(
    (s) => s.name && grades[s.id] !== undefined && grades[s.id] !== null
  );

  return (
    <div
      style={{ width: "860px", fontFamily: "'Inter', sans-serif" }}
      className="relative overflow-hidden rounded-[48px] bg-[#f6f5fb]"
    >

      {/* Ambient glows — restrained */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-violet-300/15 blur-[100px]" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-indigo-200/20 blur-[90px]" />
      </div>

      {/* Card */}
      <div className="relative z-10 m-6 rounded-[36px] border border-white/70 bg-white/75 backdrop-blur-2xl px-12 py-10 shadow-[0_20px_64px_-16px_rgba(0,0,0,0.07)]">

        {/* ── Header ─────────────────────────────────── */}
        <div className="flex items-start justify-between">

          {/* Left — brand + semester */}
          <div className="flex flex-col gap-10">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <div className="bg-violet-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-violet-600">
                PolyGPA.in
              </span>
            </div>

            {/* Semester label */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-400">
                {semester}
              </p>
            </div>
          </div>

          {/* Right — SGPA */}
<div className="text-right">
  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-400">
    SGPA
  </p>
  <h1
    className="mt-1 font-serif leading-none tracking-[-0.07em] bg-gradient-to-br from-violet-600 to-indigo-500 bg-clip-text text-transparent pr-1 pb-1"
    style={{ fontSize: "100px" }}
  >
    {sgpa}
  </h1>
</div>
        </div>

        {/* ── Subject table ───────────────────────────── */}
        <div className="mt-10">

          {/* Column headers */}
          <div className="flex items-center border-b border-black/[0.06] pb-3">
            <div className="w-28 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gray-400">
              Code
            </div>
            <div className="flex-1 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gray-400">
              Subject
            </div>
            <div className="w-24 text-right text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gray-400">
              Grade
            </div>
          </div>

          {/* Rows — only filled subjects */}
          {filled.map((subject, i) => (
            <div
              key={subject.id}
              className={`flex items-center py-5 ${i !== filled.length - 1 ? "border-b border-black/[0.04]" : ""}`}
            >
              {/* Code */}
              <div className="w-28 text-[12.5px] font-semibold tracking-[0.14em] text-gray-400">
                {subject.code}
              </div>

              {/* Name + credits */}
              <div className="flex-1 pr-8">
                <p className="text-[20px] font-semibold tracking-tight leading-snug text-[#111827]">
                  {subject.name}
                </p>
                <p className="mt-0.5 text-[13px] text-gray-400">
                  {subject.credits} {subject.credits === 1 ? "Credit" : "Credits"}
                </p>
              </div>

              {/* Grade badge */}
              <div className="flex w-24 justify-end">
                <div className="flex h-14 w-14 items-center justify-center rounded-[1.1rem] border border-violet-100 bg-violet-50 text-[20px] font-bold text-violet-700">
                  {grades[subject.id]}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Footer ──────────────────────────────────── */}
        <div className="mt-10 flex items-end justify-between border-t border-black/[0.05] pt-7">

          {/* Credits */}
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gray-400">
              Total Credits
            </p>
            <p className="mt-1.5 text-[38px] font-semibold tracking-[-0.04em] text-[#111827] leading-none">
              {totalCredits}
            </p>
          </div>

          {/* Subjects count */}
          <div className="text-center">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gray-400">
              Subjects
            </p>
            <p className="mt-1.5 text-[38px] font-semibold tracking-[-0.04em] text-[#111827] leading-none">
              {filled.length}
            </p>
          </div>

          {/* Watermark */}
          <div className="text-right">
            <p className="text-[12px] text-gray-400 mb-1">Generated via</p>
            <div className="flex items-center justify-end gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              <p className="text-[15px] font-bold tracking-tight text-violet-700">
                PolyGPA.in
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}