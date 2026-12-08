export default function HeroSurf() {
  return (
    <div id="mar" className="hero-surf" aria-hidden="true">
      <div className="sunny-anchor">
        <div className="sunny-ship"><span className="sunny-lanterns" />
          <img src="/sunny-hull.webp" alt="" width="198" height="244" />
          <img className="sunny-sails" src="/sunny-sails.webp" alt="" width="198" height="244" />
        </div>
      </div>
      <svg className="surf-layer surf-foreground" viewBox="0 0 640 148" preserveAspectRatio="none">
      <path fill="#183b59" d="M0 132 Q51 110 112 131 T245 130 T390 125 T533 125 Q582 103 640 113 V148 H0Z" />
      <path fill="none" stroke="#b7d8d4" strokeWidth="1.4" d="M0 132 Q51 110 112 131 T245 130 T390 125 T533 125 Q582 103 640 113" />
      <g fill="none" strokeLinecap="round">
        <path d="M80 131q25-4 52 2t55 1m110-10q24-5 48 1t45 3m61 4q20-6 42-8t38-7" stroke="#769eb3" strokeWidth="1.6"/>
        <path d="M145 138q17 2 34 0m150-8q22 1 43 4m91-2q14-5 28-5m19-5 14-3" stroke="#dae4d7" strokeWidth=".8"/>
      </g>
      <path style={{ fill: "rgb(var(--ink))" }} d="M0 144 Q72 132 126 142 T281 139 T431 139 T586 132 Q614 128 640 132 V148 H0Z"/>
      </svg>
      <div className="sunny-anchor sunny-spray">
        <svg viewBox="0 0 198 244" width="100%" height="100%" fill="#c2e9ee">
          <defs>
            <linearGradient id="sunny-edge">
              <stop stopColor="white" stopOpacity="0"/>
              <stop offset=".22" stopColor="white"/>
              <stop offset=".78" stopColor="white"/>
              <stop offset="1" stopColor="white" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="sunny-water" x2="0" y2="1">
              <stop stopColor="#83bfc7"/><stop offset=".18" stopColor="#376d87"/>
              <stop offset=".6" stopColor="#224d6b"/><stop offset="1" stopColor="#183b59" stopOpacity="0"/>
            </linearGradient>
            <mask id="sunny-water-window" maskUnits="userSpaceOnUse" x="-125" y="168" width="470" height="78">
              <rect x="-125" y="168" width="470" height="78" fill="url(#sunny-edge)"/>
            </mask>
            <g id="sunny-breaker">
              <path d="M0 215 C35 216 66 210 96 193 Q110 184 121 189 Q116 188 113 194 Q135 192 154 202 C179 214 205 214 240 215 V244 H0Z" fill="url(#sunny-water)"/>
              <path d="M54 210 Q81 202 98 191 Q111 182 122 189 Q116 188 113 194 Q120 191 126 194 Q120 195 117 199 Q110 194 103 198 L108 193 Q97 194 87 201Z" fill="#dfebe1"/>
              <path d="M72 207 Q88 203 96 198 M113 202 Q126 198 144 206 M139 202 Q154 204 165 209 M174 213 l12 2" stroke="#a8d4d3" strokeWidth="1.7" fill="none" strokeLinecap="round"/>
            </g>
          </defs>
          <g mask="url(#sunny-water-window)">
            <g className="sunny-passing-water">
              {[-480,-240,0,240].map(x => <use key={x} href="#sunny-breaker" x={x} />)}
            </g>
            <g className="sunny-wake" fill="none" stroke="#d0e6df" strokeLinecap="round">
              <path d="M164 212 Q188 205 209 210 T258 213 M188 217 Q209 214 226 218 T269 219" strokeWidth="2.2"/>
              <path d="M219 208 q16 4 26 2 m11 4 12 1 m-42 9 17 1" strokeWidth="1.2"/>
            </g>
          </g>
          <g className="bow-splash">
            <path d="M26 208 Q13 206 6 192 Q15 201 27 203Z" />
            <circle cx="8" cy="190" r="2.6"/><circle cx="2" cy="198" r="1.5"/>
            <circle cx="18" cy="193" r="1.7"/>
          </g>
        </svg>
      </div>
    </div>
  );
}
