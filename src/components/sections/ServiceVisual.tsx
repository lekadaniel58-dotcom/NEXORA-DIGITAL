import type { ServiceSlug } from "@/lib/routes";

/** Dedicated animated vector artwork per service — no images, no JS. */
export function ServiceVisual({ slug, className = "" }: { slug: ServiceSlug; className?: string }) {
  const id = `sv-${slug}`;
  const defs = (
    <defs>
      <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#386BFF" />
        <stop offset="1" stopColor="#8757FF" />
      </linearGradient>
      <radialGradient id={`${id}-r`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#8757FF" stopOpacity="0.55" />
        <stop offset="1" stopColor="#386BFF" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
  const common = { viewBox: "0 0 400 300", className: `w-full h-auto ${className}`, role: "presentation" as const, "aria-hidden": true };

  if (slug === "web-development") {
    return (
      <svg {...common}>
        {defs}
        <circle cx="200" cy="150" r="140" fill={`url(#${id}-r)`} />
        <g className="spin-slow" opacity="0.35">
          <circle cx="200" cy="150" r="128" fill="none" stroke={`url(#${id}-g)`} strokeDasharray="2 8" />
        </g>
        <rect x="70" y="58" width="260" height="180" rx="14" fill="#0c1019" stroke="rgba(255,255,255,0.14)" />
        <rect x="70" y="58" width="260" height="28" rx="14" fill="rgba(255,255,255,0.05)" />
        <circle cx="88" cy="72" r="4" fill="#ff5f57" /><circle cx="102" cy="72" r="4" fill="#febc2e" /><circle cx="116" cy="72" r="4" fill="#28c840" />
        <rect x="140" y="66" width="150" height="12" rx="6" fill="rgba(255,255,255,0.07)" />
        <rect x="88" y="102" width="120" height="12" rx="6" fill={`url(#${id}-g)`} />
        <rect x="88" y="122" width="90" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
        <rect x="88" y="136" width="104" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
        <rect x="88" y="158" width="58" height="20" rx="10" fill="#386BFF" className="pulse-soft" />
        <rect x="226" y="100" width="88" height="80" rx="10" fill="rgba(135,87,255,0.18)" stroke="rgba(135,87,255,0.5)" />
        <path d="M244 160l18-22 14 14 10-10 18 18" fill="none" stroke="#b9a5ff" strokeWidth="2" />
        <rect x="88" y="196" width="68" height="26" rx="8" fill="rgba(255,255,255,0.05)" />
        <rect x="166" y="196" width="68" height="26" rx="8" fill="rgba(255,255,255,0.05)" />
        <rect x="244" y="196" width="70" height="26" rx="8" fill="rgba(255,255,255,0.05)" />
        <g fontFamily="monospace" fontSize="11" fill="#9db3ff" opacity="0.9">
          <text x="300" y="44">&lt;/&gt;</text>
        </g>
        <path d="M262 246l10 24 4-10 10-4z" fill="#fff" stroke="#07090F" strokeWidth="1.5" className="pulse-soft" />
      </svg>
    );
  }

  if (slug === "business-automation") {
    const nodes = [
      { x: 70, y: 80, l: "CRM" },
      { x: 70, y: 220, l: "Form" },
      { x: 200, y: 150, l: "" },
      { x: 330, y: 70, l: "Email" },
      { x: 330, y: 150, l: "API" },
      { x: 330, y: 230, l: "PDF" },
    ];
    return (
      <svg {...common}>
        {defs}
        <circle cx="200" cy="150" r="130" fill={`url(#${id}-r)`} />
        {[[0, 2], [1, 2], [2, 3], [2, 4], [2, 5]].map(([a, b], i) => (
          <g key={i}>
            <path d={`M${nodes[a].x} ${nodes[a].y} C ${(nodes[a].x + nodes[b].x) / 2} ${nodes[a].y}, ${(nodes[a].x + nodes[b].x) / 2} ${nodes[b].y}, ${nodes[b].x} ${nodes[b].y}`} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <path d={`M${nodes[a].x} ${nodes[a].y} C ${(nodes[a].x + nodes[b].x) / 2} ${nodes[a].y}, ${(nodes[a].x + nodes[b].x) / 2} ${nodes[b].y}, ${nodes[b].x} ${nodes[b].y}`} fill="none" stroke={`url(#${id}-g)`} strokeWidth="2" className="dash-flow" style={{ animationDelay: `${i * 0.3}s` }} />
          </g>
        ))}
        <g className="spin-slow">
          <circle cx="200" cy="150" r="40" fill="none" stroke={`url(#${id}-g)`} strokeWidth="2" strokeDasharray="10 6" />
        </g>
        <circle cx="200" cy="150" r="28" fill="#0c1019" stroke="rgba(255,255,255,0.2)" />
        <path d="M192 140l16 10-16 10z" fill="#fff" />
        {nodes.filter((n) => n.l).map((n) => (
          <g key={n.l}>
            <rect x={n.x - 30} y={n.y - 16} width="60" height="32" rx="10" fill="#0c1019" stroke="rgba(255,255,255,0.18)" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontFamily="sans-serif" fill="#dfe6ff">{n.l}</text>
          </g>
        ))}
        <circle cx="330" cy="70" r="4" fill="#28c840" className="pulse-soft" transform="translate(26 -12)" />
      </svg>
    );
  }

  if (slug === "artificial-intelligence") {
    const layers = [
      [60, 100, 140, 180, 220, 260].map((y) => ({ x: 70, y: y - 10 })),
      [80, 130, 170, 220].map((y) => ({ x: 160, y })),
      [80, 130, 170, 220].map((y) => ({ x: 240, y })),
      [120, 180].map((y) => ({ x: 330, y })),
    ];
    return (
      <svg {...common}>
        {defs}
        <circle cx="200" cy="150" r="140" fill={`url(#${id}-r)`} />
        {layers.slice(0, -1).map((layer, li) =>
          layer.flatMap((a, ai) =>
            layers[li + 1].map((b, bi) => (
              <line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={`url(#${id}-g)`} strokeOpacity={0.18 + ((ai + bi) % 3) * 0.12} strokeWidth="1" />
            )),
          ),
        )}
        <path d="M70 130 L160 130 L240 170 L330 180" fill="none" stroke="#fff" strokeWidth="2" className="dash-flow" />
        {layers.flat().map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={i % 5 === 0 ? 7 : 5.5} fill="#0c1019" stroke={i % 2 ? "#8757FF" : "#386BFF"} strokeWidth="2" className={i % 3 === 0 ? "pulse-soft" : ""} style={{ animationDelay: `${(i % 6) * 0.4}s` }} />
        ))}
        <g transform="translate(300 40)">
          <rect width="78" height="30" rx="15" fill="rgba(135,87,255,0.2)" stroke="rgba(135,87,255,0.6)" />
          <text x="39" y="19" textAnchor="middle" fontSize="11" fontFamily="sans-serif" fill="#e5dcff">AI · LLM</text>
        </g>
      </svg>
    );
  }

  // digital-growth-seo
  const bars = [60, 85, 70, 110, 130, 160];
  return (
    <svg {...common}>
      {defs}
      <circle cx="200" cy="150" r="140" fill={`url(#${id}-r)`} />
      <line x1="60" y1="250" x2="350" y2="250" stroke="rgba(255,255,255,0.15)" />
      {bars.map((h, i) => (
        <rect key={i} x={74 + i * 46} y={250 - h} width="26" height={h} rx="6" fill={`url(#${id}-g)`} opacity={0.35 + i * 0.1} className="bar-grow" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
      <path d="M80 200 C 130 190, 150 170, 190 160 S 270 110, 340 70" fill="none" stroke="#fff" strokeWidth="2.5" className="dash-flow" />
      <circle cx="340" cy="70" r="6" fill="#fff" className="pulse-soft" />
      <g transform="translate(70 40)">
        <rect width="150" height="34" rx="17" fill="#0c1019" stroke="rgba(255,255,255,0.18)" />
        <circle cx="20" cy="17" r="7" fill="none" stroke="#9db3ff" strokeWidth="2" />
        <line x1="25" y1="22" x2="30" y2="27" stroke="#9db3ff" strokeWidth="2" />
        <rect x="40" y="13" width="92" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
      </g>
      <g transform="translate(264 120)" className="pulse-soft">
        <rect width="84" height="30" rx="10" fill="rgba(40,200,64,0.15)" stroke="rgba(40,200,64,0.55)" />
        <text x="42" y="19" textAnchor="middle" fontSize="11" fontFamily="sans-serif" fill="#a6f5b6">LCP · INP · CLS</text>
      </g>
    </svg>
  );
}
