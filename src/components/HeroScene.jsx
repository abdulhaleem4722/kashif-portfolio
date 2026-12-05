// Hero ke peeche chalne wala SEO "scene": tirchhi (3D tilted) screens jo halki halki tairti rehti hain.
// Sirf decoration hai (aria-hidden). Styling Tailwind classes se.
const card =
  'absolute rounded-2xl border border-[color:var(--scene-border)] bg-[var(--scene-card)] p-4 shadow-[0_25px_50px_-12px_var(--scene-shadow)] backdrop-blur animate-float-card motion-reduce:animate-none'

function Dots() {
  return (
    <div className="mb-3 flex gap-1.5">
      <i className="size-2 rounded-full bg-rose-400/80" />
      <i className="size-2 rounded-full bg-amber-300/80" />
      <i className="size-2 rounded-full bg-emerald-400/80" />
    </div>
  )
}

export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-40 [mask-image:linear-gradient(to_bottom,black_0%,black_28%,transparent_62%)] md:opacity-70 md:[mask-image:linear-gradient(to_right,transparent_42%,black_78%)] [perspective:1500px]"
    >
      <div
        className="absolute -right-[30%] top-[2%] h-[900px] w-[900px] origin-top-right scale-[0.7] md:-right-[24%] md:-top-[36%] md:origin-center md:scale-100 animate-drift motion-reduce:animate-none [transform-style:preserve-3d] [transform:rotateX(38deg)_rotateZ(-22deg)] md:[transform:rotateX(52deg)_rotateZ(-28deg)]"
      >
        {/* 1. Google search result */}
        <div className={`${card} left-0 top-16 w-[360px]`}>
          <Dots />
          <div className="mb-3 flex items-center justify-between rounded-full bg-white px-4 py-2 text-[13px] text-slate-700">
            <span>best seo specialist for small business</span>
            <span>🔍</span>
          </div>
          <div className="relative rounded-xl border-2 border-blue-500 bg-blue-50 p-3 text-[11px] text-slate-500 animate-glow-ring motion-reduce:animate-none">
            <span className="absolute -top-3 right-3 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold text-white animate-pop motion-reduce:animate-none">
              ▲ Rank #1
            </span>
            yourwebsite.com
            <b className="block text-[14px] font-medium text-blue-800">Your Business – Trusted Local Service</b>
            Optimized title, fast loading, helpful content…
          </div>
          <div className="mt-2 space-y-2 px-1 text-[11px] text-[color:var(--scene-t3)]">
            <div>competitor-one.com<b className="block text-[13px] font-medium text-[color:var(--scene-t2)]">Competitor One – Services</b></div>
            <div>competitor-two.com<b className="block text-[13px] font-medium text-[color:var(--scene-t2)]">Competitor Two – Home</b></div>
          </div>
        </div>

        {/* 2. Ranking graph */}
        <div className={`${card} left-[420px] top-0 w-[320px] [animation-delay:-2s]`}>
          <Dots />
          <p className="mb-2 text-[12px] font-semibold text-[color:var(--scene-t1)]">Organic traffic trend</p>
          <svg viewBox="0 0 300 120" className="h-[120px] w-full">
            <defs>
              <linearGradient id="hs-line" x1="0" x2="1">
                <stop offset="0" stopColor="#6366f1" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <path d="M0 100 H300 M0 60 H300 M0 20 H300" stroke="rgba(148,163,184,.18)" strokeWidth="1" />
            <path
              d="M4 104 C40 100 60 84 90 80 S140 86 170 58 S230 40 262 22 S290 10 296 8"
              fill="none"
              stroke="url(#hs-line)"
              strokeWidth="4"
              strokeLinecap="round"
              pathLength="1"
              className="[stroke-dasharray:1] animate-draw motion-reduce:animate-none"
            />
          </svg>
          <p className="mt-1 text-[11px] text-emerald-400">▲ Rankings improving (illustration)</p>
        </div>

        {/* 3. Technical audit checklist */}
        <div className={`${card} left-6 top-[380px] w-[300px] [animation-delay:-4s]`}>
          <Dots />
          <p className="mb-2 text-[12px] font-semibold text-[color:var(--scene-t1)]">SEO audit checklist</p>
          <ul className="space-y-2 text-[12px] text-[color:var(--scene-t2)]">
            {['Title & meta tags', 'Mobile friendly', 'Page speed', 'Sitemap & robots.txt', 'Schema markup'].map((t, i) => (
              <li key={t} className="flex items-center gap-2 animate-tick motion-reduce:animate-none" style={{ animationDelay: `${i * 0.35}s` }}>
                <span className="grid size-4 place-items-center rounded-full bg-emerald-500/90 text-[10px] font-bold text-white">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Keyword research */}
        <div className={`${card} left-[390px] top-[300px] w-[340px] [animation-delay:-1s]`}>
          <Dots />
          <p className="mb-2 text-[12px] font-semibold text-[color:var(--scene-t1)]">Keyword opportunities</p>
          <div className="space-y-2.5 text-[11px] text-[color:var(--scene-t2)]">
            {[
              ['seo services', 'w-[88%]'],
              ['local seo near me', 'w-[66%]'],
              ['technical seo audit', 'w-[48%]'],
              ['on-page seo tips', 'w-[72%]'],
            ].map(([k, w]) => (
              <div key={k}>
                <div className="mb-1 flex justify-between"><span>{k}</span><span className="text-emerald-400">↑</span></div>
                <div className="h-1.5 rounded-full bg-[var(--scene-track)]">
                  <div className={`h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-400 ${w}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
