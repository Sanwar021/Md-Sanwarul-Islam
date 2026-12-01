export default function LoadingSignature() {
  return (
    <div className="loading-veil-shell">
      <svg className="emerald-wave-bg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="emeraldBase" cx="50%" cy="48%" r="72%">
            <stop offset="0%" stopColor="#0b4e2f" />
            <stop offset="52%" stopColor="#042c1a" />
            <stop offset="100%" stopColor="#02140c" />
          </radialGradient>
          <linearGradient id="waveSheenA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#146b42" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#063922" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#02190f" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveRimGold" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1da666" stopOpacity="0" />
            <stop offset="45%" stopColor="#94e39b" stopOpacity="0.48" />
            <stop offset="68%" stopColor="#f7cf6b" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#1da666" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#emeraldBase)" />
        <path d="M-120 260 C240 160, 480 40, 820 -40 L-120 -40 Z" fill="url(#waveSheenA)" />
        <path d="M-120 262 C240 162, 480 42, 820 -40" fill="none" stroke="url(#waveRimGold)" strokeWidth="2.5" opacity="0.7" />
        <path d="M460 940 C740 720, 1080 540, 1520 340 L1520 940 Z" fill="url(#waveSheenA)" />
        <path d="M460 940 C740 720, 1080 540, 1520 340" fill="none" stroke="url(#waveRimGold)" strokeWidth="2.5" opacity="0.85" />
        <path d="M760 940 C1020 770, 1260 640, 1520 530" fill="none" stroke="url(#waveRimGold)" strokeWidth="1.6" opacity="0.45" />
        <path d="M900 -40 C1120 180, 1290 360, 1520 520 L1520 -40 Z" fill="url(#waveSheenA)" opacity="0.65" />
      </svg>

      <div className="loading-signature">
        <span className="card-glint glint-top-left" aria-hidden="true" />
        <span className="card-glint glint-mid-left" aria-hidden="true" />
        <span className="card-glint glint-bottom" aria-hidden="true" />

        <div className="street-emblem-row">
          <img src="/sanwar-mark-256.png" width="58" height="58" alt="" />
        </div>

        <svg className="graffiti-tag-svg" viewBox="0 0 490 176" role="img" aria-label="Sanwar">
          <defs>
            <linearGradient id="chromeGoldBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="32%" stopColor="#eef2f4" />
              <stop offset="47%" stopColor="#c9d3d7" />
              <stop offset="53%" stopColor="#f5ca5c" />
              <stop offset="78%" stopColor="#d99624" />
              <stop offset="100%" stopColor="#9d5e0c" />
            </linearGradient>

            <linearGradient id="goldCrownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff0a6" />
              <stop offset="45%" stopColor="#efb63e" />
              <stop offset="100%" stopColor="#9c5c0a" />
            </linearGradient>

            <linearGradient id="goldSplashGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#c7831b" stopOpacity="0.1" />
              <stop offset="18%" stopColor="#e5a62b" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#ffd76a" stopOpacity="0.96" />
              <stop offset="82%" stopColor="#df9920" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#b57112" stopOpacity="0.1" />
            </linearGradient>

            <linearGradient id="swooshGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c98017" />
              <stop offset="42%" stopColor="#ffe17d" />
              <stop offset="78%" stopColor="#e29e24" />
              <stop offset="100%" stopColor="#9f600b" />
            </linearGradient>

            <filter id="graffitiDrop" x="-14%" y="-18%" width="130%" height="145%">
              <feDropShadow dx="2.5" dy="4.5" stdDeviation="1.4" floodColor="#02130b" floodOpacity="0.95" />
            </filter>
          </defs>

          <g transform="translate(-8 0)">
            {/* Gold paint splash behind wordmark */}
            <g className="graffiti-splash">
              <path
                d="M42 106 L82 95 L64 89 L118 82 L106 72 L176 76 L248 70 L328 73 L392 68 L378 79 L444 78 L405 91 L452 98 L394 106 L416 116 L346 116 L246 121 L154 119 L84 126 L98 113 L48 117 Z"
                fill="url(#goldSplashGrad)"
              />
              <g fill="#f5c34b">
                <circle cx="34" cy="96" r="2.2" opacity="0.7" />
                <circle cx="52" cy="76" r="1.4" opacity="0.55" />
                <circle cx="44" cy="126" r="1.7" opacity="0.6" />
                <circle cx="62" cy="136" r="1.1" opacity="0.45" />
                <circle cx="444" cy="66" r="1.9" opacity="0.65" />
                <circle cx="462" cy="86" r="1.4" opacity="0.55" />
                <circle cx="436" cy="116" r="1.6" opacity="0.55" />
                <circle cx="412" cy="128" r="1.1" opacity="0.45" />
                <circle cx="110" cy="58" r="1.3" opacity="0.5" />
                <circle cx="352" cy="54" r="1.2" opacity="0.5" />
              </g>
            </g>

            {/* Tilted Gold Crown atop the S */}
            <g className="graffiti-crown" transform="translate(88 46) rotate(-17)" filter="url(#graffitiDrop)">
              <path
                d="M-28 0 L-33 -25 L-15 -11 L0 -32 L15 -11 L33 -25 L28 0 Z"
                fill="url(#goldCrownGrad)"
                stroke="#03180f"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M-26 3 L26 3 L24 10 L-24 10 Z"
                fill="url(#goldCrownGrad)"
                stroke="#03180f"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <circle cx="-33" cy="-27" r="3.2" fill="#ffe896" stroke="#03180f" strokeWidth="1.6" />
              <circle cx="0" cy="-34" r="3.8" fill="#ffe896" stroke="#03180f" strokeWidth="1.6" />
              <circle cx="33" cy="-27" r="3.2" fill="#ffe896" stroke="#03180f" strokeWidth="1.6" />
              <circle cx="-15" cy="-13" r="2.2" fill="#ffd96e" />
              <circle cx="15" cy="-13" r="2.2" fill="#ffd96e" />
            </g>

            {/* Bold 3D Chrome-to-Gold Graffiti Letters (animated sequentially letter-by-letter) */}
            <g className="graffiti-wordmark" filter="url(#graffitiDrop)">
              {/* S */}
              <g className="g-letter g-l1">
                <path
                  d="M148 53 C124 41, 90 48, 86 67 C82 86, 128 83, 124 103 C120 120, 92 126, 76 146 L94 149 C118 129, 146 122, 150 98 C154 74, 108 79, 111 64 C113 55, 132 54, 145 63 Z"
                  fill="url(#chromeGoldBody)"
                  stroke="#03180f"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M144 57 C120 46, 94 52, 92 67 C90 82, 136 78, 134 100 C132 119, 102 126, 84 146"
                  fill="none"
                  stroke="#fff4c4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>

              {/* a */}
              <g className="g-letter g-l2">
                <path
                  d="M196 78 C172 74, 154 91, 153 111 C152 127, 168 133, 185 120 L183 130 L199 130 L211 77 L195 77 Z M188 92 L183 112 C175 119, 167 117, 168 107 C169 96, 178 89, 188 92 Z"
                  fill="url(#chromeGoldBody)"
                  stroke="#03180f"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M196 81 C174 79, 159 94, 159 111 C159 124, 174 126, 188 112 L198 81 L191 128"
                  fill="none"
                  stroke="#fff4c4"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* n */}
              <g className="g-letter g-l3">
                <path
                  d="M210 130 L223 77 L239 77 L236 88 C246 76, 265 73, 272 86 C275 93, 274 102, 266 130 L250 130 L256 102 C258 93, 255 89, 248 90 C241 91, 235 97, 232 108 L226 130 Z"
                  fill="url(#chromeGoldBody)"
                  stroke="#03180f"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M218 127 L230 80 C245 78, 266 78, 263 97 L258 127"
                  fill="none"
                  stroke="#fff4c4"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* w */}
              <g className="g-letter g-l4">
                <path
                  d="M276 77 L292 77 L292 110 L309 78 L322 78 L324 110 L342 76 L358 76 L331 130 L316 130 L313 99 L297 130 L282 130 Z"
                  fill="url(#chromeGoldBody)"
                  stroke="#03180f"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M284 80 L290 125 L314 82 L324 125 L349 79"
                  fill="none"
                  stroke="#fff4c4"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* a */}
              <g className="g-letter g-l5">
                <path
                  d="M393 78 C369 74, 351 91, 350 111 C349 127, 365 133, 382 120 L380 130 L396 130 L408 77 L392 77 Z M385 92 L380 112 C372 119, 364 117, 365 107 C366 96, 375 89, 385 92 Z"
                  fill="url(#chromeGoldBody)"
                  stroke="#03180f"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M393 81 C371 79, 356 94, 356 111 C356 124, 371 126, 385 112 L395 81 L388 128"
                  fill="none"
                  stroke="#fff4c4"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* r */}
              <g className="g-letter g-l6">
                <path
                  d="M406 130 L419 77 L435 77 L432 88 C441 75, 452 74, 458 78 L451 93 C444 90, 434 94, 429 109 L422 130 Z"
                  fill="url(#chromeGoldBody)"
                  stroke="#03180f"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M414 127 L426 80 C435 79, 446 79, 453 84"
                  fill="none"
                  stroke="#fff4c4"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Sweeping double gold graffiti swoosh underneath */}
            <g className="graffiti-swoosh" filter="url(#graffitiDrop)">
              <path
                className="swoosh-path s-main"
                d="M150 144 C228 131, 318 128, 396 135 C332 140, 260 144, 198 153"
                fill="none"
                stroke="#03180f"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="swoosh-path s-gold"
                d="M150 144 C228 131, 318 128, 396 135 C332 140, 260 144, 198 153"
                fill="none"
                stroke="url(#swooshGoldGrad)"
                strokeWidth="5.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
