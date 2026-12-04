/** Faixa de ondas japonesas (seigaiha): arcos concêntricos repetidos, em azul oceânico. */
export default function Waves({ className = "", id }: { className?: string; id: string }) {
  return (
    <svg className={className} viewBox="0 0 240 96" fill="none" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
          {[0, 20, 40].map((cx) => (
            <g key={cx} transform={`translate(${cx - 20} 0)`}>
              <WaveScale />
            </g>
          ))}
          {[10, 30].map((cx) => (
            <g key={cx} transform={`translate(${cx - 20} 10)`}>
              <WaveScale />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="240" height="96" fill={`url(#${id})`} />
    </svg>
  );
}

function WaveScale() {
  // Uma "escama" de onda: semicírculos concêntricos com fundo que cobre a fileira de trás.
  return (
    <g>
      <path d="M0 20a20 20 0 0 1 40 0z" fill="rgb(var(--ink))" />
      {[19, 14.5, 10, 5.5].map((r) => (
        <path key={r} d={`M${20 - r} 20a${r} ${r} 0 0 1 ${r * 2} 0`} stroke="rgb(var(--blue))" strokeOpacity={r === 19 ? 0.55 : 0.32} strokeWidth="1" />
      ))}
    </g>
  );
}
