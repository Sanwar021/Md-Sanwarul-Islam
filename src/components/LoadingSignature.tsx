export default function LoadingSignature() {
  return (
    <div className="loading-veil-shell">
      <div className="loading-signature">
        <svg className="graffiti-tag-svg" viewBox="0 0 490 176" role="img" aria-label="Sanwar">
          <defs>
            <linearGradient id="tagLetterFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="32%" stopColor="#f6eee4" />
              <stop offset="47%" stopColor="#e9dacb" />
                <stop offset="78%" stopColor="#c2a997" />
              <stop offset="100%" stopColor="#9c8579" />
            </linearGradient>

            <linearGradient id="tagCrownFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffc2ae" />
              <stop offset="45%" stopColor="#f28670" />
              <stop offset="100%" stopColor="#a7443d" />
            </linearGradient>

            <linearGradient id="tagPaintFill" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#9c413c" stopOpacity="0.1" />
              <stop offset="18%" stopColor="#b9544d" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#e58270" stopOpacity="0.96" />
              <stop offset="82%" stopColor="#b9544d" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#9c413c" stopOpacity="0.1" />
            </linearGradient>

            <linearGradient id="tagUnderline" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b64d44" />
              <stop offset="42%" stopColor="#ffc2ae" />
              <stop offset="78%" stopColor="#f28670" />
              <stop offset="100%" stopColor="#a7443d" />
            </linearGradient>

            <filter id="graffitiDrop" x="-14%" y="-18%" width="130%" height="145%">
              <feDropShadow dx="2.5" dy="4.5" stdDeviation="1.4" floodColor="#100e12" floodOpacity="0.95" />
            </filter>
          </defs>

          <g transform="translate(-8 0)">
            {/* Paint splash behind wordmark */}
            <g className="graffiti-splash">
              <path
                d="M42 106 L82 95 L64 89 L118 82 L106 72 L176 76 L248 70 L328 73 L392 68 L378 79 L444 78 L405 91 L452 98 L394 106 L416 116 L346 116 L246 121 L154 119 L84 126 L98 113 L48 117 Z"
                fill="url(#tagPaintFill)"
              />
              <g fill="#f28670">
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

            {/* Tilted crown atop the S */}
            <g className="graffiti-crown" transform="translate(88 46) rotate(-17)" filter="url(#graffitiDrop)">
              <path
                d="M-28 0 L-33 -25 L-15 -11 L0 -32 L15 -11 L33 -25 L28 0 Z"
                fill="url(#tagCrownFill)"
                stroke="#1a151b"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M-26 3 L26 3 L24 10 L-24 10 Z"
                fill="url(#tagCrownFill)"
                stroke="#1a151b"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <circle cx="-33" cy="-27" r="3.2" fill="#ffc2ae" stroke="#1a151b" strokeWidth="1.6" />
              <circle cx="0" cy="-34" r="3.8" fill="#ffc2ae" stroke="#1a151b" strokeWidth="1.6" />
              <circle cx="33" cy="-27" r="3.2" fill="#ffc2ae" stroke="#1a151b" strokeWidth="1.6" />
              <circle cx="-15" cy="-13" r="2.2" fill="#f6a48e" />
              <circle cx="15" cy="-13" r="2.2" fill="#f6a48e" />
            </g>

            {/* Graffiti lettering */}
            <g className="graffiti-wordmark" filter="url(#graffitiDrop)">
              {/* S */}
              <g className="g-letter g-l1">
                <path
                  d="M148 53 C124 41, 90 48, 86 67 C82 86, 128 83, 124 103 C120 120, 92 126, 76 146 L94 149 C118 129, 146 122, 150 98 C154 74, 108 79, 111 64 C113 55, 132 54, 145 63 Z"
                  fill="url(#tagLetterFill)"
                  stroke="#1a151b"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M144 57 C120 46, 94 52, 92 67 C90 82, 136 78, 134 100 C132 119, 102 126, 84 146"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>

              {/* a */}
              <g className="g-letter g-l2">
                <path
                  d="M196 78 C172 74, 154 91, 153 111 C152 127, 168 133, 185 120 L183 130 L199 130 L211 77 L195 77 Z M188 92 L183 112 C175 119, 167 117, 168 107 C169 96, 178 89, 188 92 Z"
                  fill="url(#tagLetterFill)"
                  stroke="#1a151b"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M196 81 C174 79, 159 94, 159 111 C159 124, 174 126, 188 112 L198 81 L191 128"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* n */}
              <g className="g-letter g-l3">
                <path
                  d="M210 130 L223 77 L239 77 L236 88 C246 76, 265 73, 272 86 C275 93, 274 102, 266 130 L250 130 L256 102 C258 93, 255 89, 248 90 C241 91, 235 97, 232 108 L226 130 Z"
                  fill="url(#tagLetterFill)"
                  stroke="#1a151b"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M218 127 L230 80 C245 78, 266 78, 263 97 L258 127"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* w */}
              <g className="g-letter g-l4">
                <path
                  d="M276 77 L292 77 L292 110 L309 78 L322 78 L324 110 L342 76 L358 76 L331 130 L316 130 L313 99 L297 130 L282 130 Z"
                  fill="url(#tagLetterFill)"
                  stroke="#1a151b"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M284 80 L290 125 L314 82 L324 125 L349 79"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* a */}
              <g className="g-letter g-l5">
                <path
                  d="M393 78 C369 74, 351 91, 350 111 C349 127, 365 133, 382 120 L380 130 L396 130 L408 77 L392 77 Z M385 92 L380 112 C372 119, 364 117, 365 107 C366 96, 375 89, 385 92 Z"
                  fill="url(#tagLetterFill)"
                  stroke="#1a151b"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M393 81 C371 79, 356 94, 356 111 C356 124, 371 126, 385 112 L395 81 L388 128"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* r */}
              <g className="g-letter g-l6">
                <path
                  d="M406 130 L419 77 L435 77 L432 88 C441 75, 452 74, 458 78 L451 93 C444 90, 434 94, 429 109 L422 130 Z"
                  fill="url(#tagLetterFill)"
                  stroke="#1a151b"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  className="g-stroke-flash"
                  d="M414 127 L426 80 C435 79, 446 79, 453 84"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Painted underline */}
            <g className="graffiti-swoosh" filter="url(#graffitiDrop)">
              <path
                className="swoosh-path s-main"
                d="M150 144 C228 131, 318 128, 396 135 C332 140, 260 144, 198 153"
                fill="none"
                stroke="#1a151b"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="swoosh-path s-accent"
                d="M150 144 C228 131, 318 128, 396 135 C332 140, 260 144, 198 153"
                fill="none"
                stroke="url(#tagUnderline)"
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
