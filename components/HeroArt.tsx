/** Blueprint pozadina hero sekcije: tehnički nacrt pročelja ojačanog FRCM mrežicom. */
export default function HeroArt({ className }: { className?: string }) {
  const L = '#a8c8e8'; // blueprint linija
  return (
    <svg
      className={className}
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Tehnički nacrt pročelja kuće ojačanog FRCM sustavom"
    >
      <g fill="none" stroke={L} strokeWidth="1.4" opacity="0.9">
        {/* Lijevi nacrt: presjek zida s FRCM slojevima */}
        <g transform="translate(120,150)">
          <rect x="0" y="0" width="70" height="320" />
          <path d="M0 53 H70 M0 106 H70 M0 159 H70 M0 212 H70 M0 265 H70" opacity="0.6" />
          <rect x="70" y="0" width="14" height="320" />
          <path d="M77 8 V312" stroke={L} strokeWidth="2.5" strokeDasharray="6 5" />
          <rect x="84" y="0" width="12" height="320" />
          {/* kote */}
          <path d="M0 345 H96" />
          <path d="M0 340 V350 M96 340 V350" />
          <text x="48" y="366" fill={L} fontSize="13" textAnchor="middle" fontFamily="monospace">FRCM 12mm</text>
          <text x="-6" y="-14" fill={L} fontSize="13" fontFamily="monospace">PRESJEK A–A</text>
        </g>

        {/* Središnji nacrt: pročelje kuće */}
        <g transform="translate(470,120)">
          <path d="M0 130 L130 20 L260 130" />
          <path d="M14 130 L130 34 L246 130" opacity="0.55" />
          <rect x="20" y="130" width="220" height="290" />
          {/* prozori i vrata */}
          <rect x="46" y="168" width="52" height="58" />
          <path d="M72 168 V226 M46 197 H98" opacity="0.6" />
          <rect x="162" y="168" width="52" height="58" />
          <path d="M188 168 V226 M162 197 H214" opacity="0.6" />
          <rect x="105" y="300" width="50" height="120" />
          <path d="M130 300 V420" opacity="0.5" />
          {/* FRCM mreža preko pročelja */}
          <g stroke={L} strokeWidth="1" opacity="0.5">
            <path d="M20 168 H240 M20 206 H240 M20 244 H240 M20 282 H240 M20 320 H240 M20 358 H240 M20 396 H240" />
            <path d="M58 130 V420 M96 130 V420 M130 130 V420 M164 130 V420 M202 130 V420" />
          </g>
          {/* kote visine */}
          <path d="M270 20 V420" opacity="0.5" />
          <path d="M264 20 H276 M264 130 H276 M264 420 H276" />
          <text x="290" y="80" fill={L} fontSize="13" fontFamily="monospace">+6.20</text>
          <text x="290" y="280" fill={L} fontSize="13" fontFamily="monospace">±0.00</text>
          <text x="-4" y="-14" fill={L} fontSize="13" fontFamily="monospace">PROČELJE — OJAČANJE FRCM</text>
        </g>

        {/* Desni nacrt: shema seizmičkog opterećenja */}
        <g transform="translate(860,170)">
          <rect x="40" y="40" width="150" height="240" />
          <path d="M40 100 H190 M40 160 H190 M40 220 H190" opacity="0.5" />
          <path d="M0 40 h30 M0 100 h30 M0 160 h30 M0 220 h30 M0 280 h30" />
          <path d="M8 46 q10 -12 0 -0 M8 46 l16 -6 M8 106 l16 -6 M8 166 l16 -6 M8 226 l16 -6 M8 286 l16 -6" />
          <path d="M8 40 V286" />
          <text x="115" y="24" fill={L} fontSize="13" textAnchor="middle" fontFamily="monospace">SEIZMIČKA SILA</text>
          <text x="115" y="308" fill={L} fontSize="13" textAnchor="middle" fontFamily="monospace">SHEMA F</text>
        </g>
      </g>
    </svg>
  );
}
