/** Presjek FRCM sustava — dijagram slojeva (inline SVG, oštar na svakom zaslonu). */
export default function FrcmDiagram({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 360"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Presjek FRCM sustava: ziđe, mineralna žbuka, mrežica od vlakana, završni sloj žbuke"
    >
      <defs>
        <linearGradient id="meshG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6598c7" />
          <stop offset="1" stopColor="#16324b" />
        </linearGradient>
      </defs>

      {/* Ziđe (opeka) */}
      <g>
        <rect x="30" y="40" width="150" height="280" rx="6" fill="#d3c1ab" />
        <g stroke="#b49f84" strokeWidth="2">
          <path d="M30 96 h150 M30 152 h150 M30 208 h150 M30 264 h150" />
          <path d="M80 40 V96 M130 40 V96 M55 96 V152 M105 96 V152 M155 96 V152 M80 152 V208 M130 152 V208 M55 208 V264 M105 208 V264 M155 208 V264 M80 264 V320 M130 264 V320" />
        </g>
      </g>

      {/* 1. prvi sloj mineralne žbuke */}
      <rect x="180" y="40" width="34" height="280" fill="#aab9c4" />
      {/* 2. mrežica od vlakana */}
      <g stroke="url(#meshG)" strokeWidth="5">
        <path d="M197 46 V314" />
        <path d="M188 60 H206 M188 92 H206 M188 124 H206 M188 156 H206 M188 188 H206 M188 220 H206 M188 252 H206 M188 284 H206" />
      </g>
      {/* 3. drugi (završni) sloj žbuke */}
      <rect x="214" y="40" width="30" height="280" fill="#c9d3da" />

      {/* Oznake slojeva */}
      <g fontFamily="Segoe UI, Arial, sans-serif" fontSize="15" fontWeight="700" fill="#0d1f2d">
        <g>
          <circle cx="290" cy="72" r="13" fill="#16324b" />
          <text x="290" y="77" textAnchor="middle" fill="#fff" fontSize="14">1</text>
          <text x="312" y="70" fill="#0d1f2d">Priprema podloge</text>
          <text x="312" y="90" fill="#5a6b76" fontWeight="600" fontSize="13">čišćenje i vlaženje ziđa</text>
        </g>
        <g>
          <circle cx="290" cy="140" r="13" fill="#16324b" />
          <text x="290" y="145" textAnchor="middle" fill="#fff" fontSize="14">2</text>
          <text x="312" y="138" fill="#0d1f2d">Mineralna žbuka</text>
          <text x="312" y="158" fill="#5a6b76" fontWeight="600" fontSize="13">prvi tanki sloj (~5 mm)</text>
        </g>
        <g>
          <circle cx="290" cy="208" r="13" fill="#6598c7" />
          <text x="290" y="213" textAnchor="middle" fill="#fff" fontSize="14">3</text>
          <text x="312" y="206" fill="#0d1f2d">Mrežica od vlakana</text>
          <text x="312" y="226" fill="#5a6b76" fontWeight="600" fontSize="13">karbon / staklo / bazalt</text>
        </g>
        <g>
          <circle cx="290" cy="276" r="13" fill="#16324b" />
          <text x="290" y="281" textAnchor="middle" fill="#fff" fontSize="14">4</text>
          <text x="312" y="274" fill="#0d1f2d">Završni sloj žbuke</text>
          <text x="312" y="294" fill="#5a6b76" fontWeight="600" fontSize="13">obavija i štiti vlakna</text>
        </g>
      </g>

      {/* Debljina */}
      <g stroke="#5a6b76" strokeWidth="1.5" fill="none">
        <path d="M180 330 H244" />
        <path d="M180 326 V334 M244 326 V334" />
      </g>
      <text x="212" y="350" textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#5a6b76">svega ~10–15 mm</text>
    </svg>
  );
}
