/*
  Ilustrações oceânicas em SVG, inspiradas nas gravuras ukiyo-e:
  GreatWave (onda grande com crista de espuma), CardWave (recortes para os cards),
  WaveDivider (divisória entre seções) e Droplets (gotas que sobem devagar).
*/

type Pt = [number, number];

// Ponto de uma curva de Bézier cúbica, para espalhar a espuma ao longo da crista.
const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

function Foam({ from, c1, c2, to, count, r, id }: { from: Pt; c1: Pt; c2: Pt; to: Pt; count: number; r: number; id: string }) {
  return (
    <g fill="#E8F4FF">
      {Array.from({ length: count }, (_, i) => {
        const [x, y] = bez(from, c1, c2, to, (i + 0.5) / count);
        const s = r * (0.6 + 0.4 * Math.sin(i * 1.7 + 1));
        return <circle key={`${id}${i}`} cx={x.toFixed(1)} cy={(y - s * 0.4).toFixed(1)} r={s.toFixed(1)} />;
      })}
    </g>
  );
}

/** Onda grande: fundo do mar em camadas, corpo da onda com listras e crista de espuma em garras. */
export function GreatWave({ className = "", flip = false, id = "gw" }: { className?: string; flip?: boolean; id?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 300" fill="none" aria-hidden preserveAspectRatio="xMidYMax slice" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1675D1" />
          <stop offset=".55" stopColor="#1246A0" />
          <stop offset="1" stopColor="#061640" />
        </linearGradient>
      </defs>
      {/* Mar ao fundo */}
      <path d="M0 300V206c70-24 130 10 210-8s150-30 230-10 120 4 160-6v118z" fill="#1246A0" opacity=".35" />
      {/* Corpo da onda */}
      <path
        d="M0 300v-62c60-10 104-38 140-86 40-54 104-84 172-74 52 8 78 44 66 76-9 24-36 30-50 14 16-2 24-16 16-30-12-20-44-22-70-4-38 26-48 84-16 124 34 42 110 38 170 20 70-20 120-12 162-18v40z"
        fill={`url(#${id}-body)`}
      />
      {/* Listras internas, como entalhes da gravura */}
      <g stroke="#E8F4FF" strokeOpacity=".35" strokeWidth="1.4" strokeLinecap="round">
        <path d="M24 262c56-14 92-44 124-90 34-48 92-76 150-70" />
        <path d="M44 280c56-10 102-40 134-84 30-42 74-66 118-66" />
        <path d="M262 250c34 30 104 26 160 10" />
        <path d="M250 222c18 26 54 34 96 30" />
      </g>
      {/* Crista de espuma */}
      <path d="M140 152c40-54 104-84 172-74 52 8 78 44 66 76" stroke="#E8F4FF" strokeWidth="3" strokeLinecap="round" />
      <Foam id={`${id}a`} from={[140, 152]} c1={[180, 98]} c2={[244, 68]} to={[312, 78]} count={14} r={6} />
      <Foam id={`${id}b`} from={[312, 78]} c1={[364, 86]} c2={[390, 122]} to={[378, 154]} count={7} r={5} />
      {/* Ondulação da frente */}
      <path d="M0 300v-26c50-8 90-22 140-18s90 22 150 18 110-24 170-22 100 14 140 10v38z" fill="#061640" />
      <path d="M0 276c50-8 90-22 140-18s90 22 150 18 110-24 170-22 100 14 140 10" stroke="#32B8DC" strokeOpacity=".5" strokeWidth="1.2" />
    </svg>
  );
}

/** Recortes de onda para os cantos inferiores dos cards; cada variante tem outra composição. */
export function CardWave({ variant, className = "" }: { variant: number; className?: string }) {
  const v = variant % 6;
  return (
    <svg className={className} viewBox="0 0 160 90" fill="none" aria-hidden>
      {v === 0 && (
        <g>
          <path d="M20 90c10-30 40-54 76-50 26 3 40 24 32 40-6 12-22 12-26 2 10 0 14-10 8-18-10-12-32-6-40 14-4 10-4 12-4 12z" fill="#1246A0" />
          <path d="M46 52c16-12 40-16 56-8" stroke="#E8F4FF" strokeOpacity=".6" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M0 90c30-10 60-8 90-2s50 2 70-4v6z" fill="#061640" />
        </g>
      )}
      {v === 1 && (
        <g stroke="#1675D1" strokeWidth="1.2" strokeOpacity=".7">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4, 5].map((i) => {
              const cx = i * 32 + (row % 2) * 16;
              const cy = 90 - row * 14;
              return (
                <g key={`${row}-${i}`}>
                  <path d={`M${cx - 16} ${cy}a16 16 0 0 1 32 0z`} fill="#081333" stroke="none" />
                  {[16, 11, 6].map((r) => (
                    <path key={r} d={`M${cx - r} ${cy}a${r} ${r} 0 0 1 ${r * 2} 0`} />
                  ))}
                </g>
              );
            }),
          )}
        </g>
      )}
      {v === 2 && (
        <g>
          <path d="M0 90V64c22-10 40 6 62-2s38-24 62-14 30 6 36 2v40z" fill="#1246A0" opacity=".7" />
          <path d="M0 90V76c26-8 46 6 70-2s44-14 64-6 20 4 26 2v20z" fill="#061640" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={66 + i * 9} cy={50 - i * 2} r={3 - i * 0.4} fill="#E8F4FF" opacity=".8" />
          ))}
        </g>
      )}
      {v === 3 && (
        <g stroke="#32B8DC" strokeOpacity=".55" strokeWidth="1.3" strokeLinecap="round">
          <path d="M0 60c20-10 40-10 60 0s40 10 60 0 30-8 40-4" />
          <path d="M0 72c20-10 40-10 60 0s40 10 60 0 30-8 40-4" />
          <path d="M0 84c20-10 40-10 60 0s40 10 60 0 30-8 40-4" />
        </g>
      )}
      {v === 4 && (
        <g>
          <path d="M160 90c-8-26-32-46-64-44-24 2-36 22-28 36 6 10 20 9 22 0-8 0-12-8-6-14 10-10 30-4 36 14z" fill="#1675D1" opacity=".85" />
          <path d="M120 54c-14-6-32-4-44 6" stroke="#E8F4FF" strokeOpacity=".55" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M0 90c30-8 70-12 100-6s46 2 60-2v8z" fill="#061640" />
        </g>
      )}
      {v === 5 && (
        <g>
          <path d="M0 90V70c18-12 38-12 54 0 16-12 36-12 52 0 16-12 36-12 54 0v20z" fill="#1246A0" opacity=".55" />
          <path d="M0 70c18-12 38-12 54 0 16-12 36-12 52 0 16-12 36-12 54 0" stroke="#E8F4FF" strokeOpacity=".45" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}

/** Divisória de seção em forma de ondas. `to` é a cor da seção seguinte. */
export function WaveDivider({ to = "#050810", from = "transparent", className = "" }: { to?: string; from?: string; className?: string }) {
  return (
    <div className={`relative h-12 w-full overflow-hidden sm:h-16 ${className}`} style={{ background: from }} aria-hidden>
      <svg className="absolute inset-0 h-full w-[calc(100%+60px)] animate-tide motion-reduce:animate-none" viewBox="0 0 1440 64" preserveAspectRatio="none" fill="none">
        <path d="M0 40c120-24 240-24 360 0s240 24 360 0 240-24 360 0 240 24 360 0v24H0z" fill="#1246A0" opacity=".35" />
        <path d="M0 48c120-18 240-18 360 0s240 18 360 0 240-18 360 0 240 18 360 0v16H0z" fill={to} />
        <path d="M0 48c120-18 240-18 360 0s240 18 360 0 240-18 360 0 240 18 360 0" stroke="#32B8DC" strokeOpacity=".35" strokeWidth="1" />
      </svg>
    </div>
  );
}

/** Pequenas gotas que sobem devagar. Posições fixas, para não pesar. */
export function Droplets({ className = "" }: { className?: string }) {
  const drops = [
    [8, 0, 3], [18, 3, 2], [30, 6, 2.5], [44, 1.5, 2], [61, 4.5, 3], [74, 2, 2], [86, 7, 2.5], [93, 5, 2],
  ];
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden motion-reduce:hidden ${className}`} aria-hidden>
      {drops.map(([left, delay, size], i) => (
        <span
          key={i}
          className="absolute bottom-0 animate-bubble rounded-full border border-paper/40 bg-paper/10"
          style={{ left: `${left}%`, width: size * 2, height: size * 2, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
