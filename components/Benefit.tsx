// Three small looping pictures, one for each benefit. The movement is in globals.css.

/** A duct and a pipe meet, then the pipe moves clear. */
export const Clash = () => (
  <svg className="picture clash" viewBox="0 0 320 200" data-live="" aria-hidden="true">
    <path d="M-900 78H1200V130H-900Z" fill="#fff" /><path d="M-900 78H1200M-900 130H1200M70 78V130M250 78V130" stroke="#10312b" strokeWidth="3" fill="none" />
    <path d="M24 104H54M44 96l10 8-10 8M274 104H304M294 96l10 8-10 8" stroke="#10312b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g className="pipe"><path d="M146 -300V500" stroke="#10312b" strokeWidth="30" /><path d="M146 -300V500" stroke="#ffc23d" strokeWidth="24" /></g>
    <circle className="hit" cx="146" cy="104" r="40" fill="none" stroke="#10312b" strokeWidth="5" />
  </svg>
);

/** A drawing is ticked off and the next one comes up. */
export const Review = () => (
  <svg className="picture review" viewBox="52 12 246 168" data-live="" aria-hidden="true">
    {[2, 1, 0].map((i) => (
      <g key={i} className="slip" style={{ animationDelay: `${i * 2 - 6}s` }}>
        <rect x="90" y="30" width="170" height="130" rx="8" fill="#fff" stroke="#10312b" strokeWidth="3" />
        <path d={['M112 54H196V122H112ZM154 54V96H196M112 88H136', 'M112 122V72L154 50 196 72V122ZM134 122V96H156V122', 'M112 64H196M112 84H196M112 104H196M126 54V122M154 54V122M182 54V122'][i]} fill="none" stroke="#10312b" strokeWidth="3" />
        <circle cx="228" cy="132" r="17" fill="#2fa37c" /><path className="tick" style={{ animationDelay: `${i * 2 - 6}s` }} d="M220 132l6 7 11-13" pathLength="1" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);

/** Loose files drop into one tidy grid. */
export const Files = () => (
  <svg className="picture files" viewBox="42 4 236 192" data-live="" aria-hidden="true">
    <path d="M82 20V180M134 20V180M186 20V180M238 20V180M60 48H260M60 100H260M60 152H260" stroke="#fff" strokeOpacity=".28" strokeWidth="2" strokeDasharray="4 6" />
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} className="file" style={{ '--x': `${[-34, 10, 30, -30, 22, 34][i]}px`, '--y': `${[-26, -40, -14, 34, 44, 22][i]}px`, '--a': `${[-24, 13, 32, 18, -20, -34][i]}deg`, animationDelay: `${i * 0.09}s` } as React.CSSProperties}>
        <rect x={86 + (i % 3) * 52} y={54 + Math.floor(i / 3) * 52} width="44" height="42" rx="7" fill={['#ffc23d', '#ff5b1f', '#8fe0c4', '#f3f6f4', '#ffc23d', '#ff5b1f'][i]} />
        <path d={`M${96 + (i % 3) * 52} ${68 + Math.floor(i / 3) * 52}h24m-24 8h24m-24 8h14`} stroke="#10312b" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);
