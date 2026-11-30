import { Radio, Thermometer } from "lucide-react";

export function ShipScene() {
  return (
    <div className="relative mt-2 min-h-[520px] w-full lg:mt-0 lg:min-h-[560px]" aria-label="Ilustrasi demo kapal kontainer">
      <div className="absolute left-0 top-1 z-10 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#7f93aa]" data-demo>
        <span className="h-px w-7 bg-[#456079]" />
        <span>DEMO-0001 / Esensial Ocean / Preview</span>
      </div>

      <svg
        className="ship-scene-art absolute inset-x-[-4%] top-10 z-[1] h-[calc(100%_-_2rem)] w-[108%] overflow-visible"
        viewBox="0 0 900 560"
        role="img"
        aria-labelledby="ship-title ship-description"
      >
        <title id="ship-title">Ilustrasi kapal kontainer Esensial</title>
        <desc id="ship-description">Ilustrasi demonstrasi kapal kontainer di laut dengan panel data dummy.</desc>
        <defs>
          <linearGradient id="sea-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0746d3" stopOpacity=".16" />
            <stop offset="1" stopColor="#020624" stopOpacity=".95" />
          </linearGradient>
          <linearGradient id="hull-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1e3c78" />
            <stop offset=".55" stopColor="#0d1f4d" />
            <stop offset="1" stopColor="#050d2b" />
          </linearGradient>
          <linearGradient id="deck-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#173068" />
            <stop offset="1" stopColor="#09173d" />
          </linearGradient>
          <radialGradient id="radar-gradient">
            <stop offset="0" stopColor="#2967ff" stopOpacity=".22" />
            <stop offset="1" stopColor="#2967ff" stopOpacity="0" />
          </radialGradient>
          <filter id="ship-shadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#000" floodOpacity=".45" />
          </filter>
          <filter id="node-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <g id="cargo-box">
            <polygon points="0,10 12,0 78,0 66,10" fill="currentColor" />
            <polygon points="0,10 66,10 66,42 0,42" fill="currentColor" opacity=".82" />
            <polygon points="66,10 78,0 78,32 66,42" fill="currentColor" opacity=".58" />
            <path d="M8 14v24M18 14v24M28 14v24M38 14v24M48 14v24M58 14v24M4 20h60M4 29h60" stroke="#00021d" strokeOpacity=".26" />
          </g>
        </defs>

        <circle cx="450" cy="350" r="245" fill="url(#radar-gradient)" />
        <g fill="none" stroke="#4f7cc4" strokeOpacity=".16">
          <circle cx="450" cy="350" r="115" /><circle cx="450" cy="350" r="185" /><circle cx="450" cy="350" r="255" />
          <path d="M170 350h560M450 90v520" />
        </g>
        <g className="radar-sweep" opacity=".4">
          <path d="M450 350 610 160A310 310 0 0 1 720 350Z" fill="url(#radar-gradient)" />
          <path d="M450 350 620 180" stroke="#38bdf8" strokeOpacity=".3" />
        </g>
        <path className="route-dash" d="M90 185C220 80 400 110 520 190S760 245 825 150" fill="none" stroke="#3b82f6" strokeOpacity=".65" strokeWidth="1.5" />
        <circle cx="90" cy="185" r="3" fill="#3b82f6" /><circle cx="825" cy="150" r="3" fill="#38bdf8" />

        <ellipse cx="455" cy="450" rx="330" ry="66" fill="url(#sea-gradient)" />
        <g className="wave-line" fill="none" stroke="#38bdf8" strokeOpacity=".2" strokeWidth="1.2">
          <path d="M75 430c80-20 130 18 210 0s130 18 210 0 130 18 210 0 130 18 210 0" />
          <path d="M110 466c80-20 130 18 210 0s130 18 210 0 130 18 210 0 130 18 210 0" strokeOpacity=".11" />
        </g>
        <g className="wave-line wave-line-delayed" fill="none" stroke="#7eb3ff" strokeOpacity=".12">
          <path d="M30 406c80-20 130 18 210 0s130 18 210 0 130 18 210 0 130 18 210 0" />
          <path d="M90 490c80-20 130 18 210 0s130 18 210 0 130 18 210 0" />
        </g>

        <g className="ship-float" filter="url(#ship-shadow)">
          <path d="M151 357 687 345 785 385 711 445 255 452 156 407Z" fill="url(#hull-gradient)" />
          <path d="m156 407 99 45 456-7 74-60-48-40-536 12Z" fill="#040c29" opacity=".75" />
          <path d="m151 357 536-12 98 40-48 40-585-2Z" fill="url(#deck-gradient)" />
          <path d="m171 365 512-9 74 28-35 24-551-5Z" fill="#18326e" opacity=".72" />
          <path d="M180 416 274 444 709 437" fill="none" stroke="#456ab0" strokeOpacity=".48" />

          <g style={{ color: "#0746d3" }}><use href="#cargo-box" x="205" y="278" /><use href="#cargo-box" x="283" y="276" /><use href="#cargo-box" x="361" y="274" /><use href="#cargo-box" x="439" y="272" /><use href="#cargo-box" x="517" y="270" /></g>
          <g style={{ color: "#2563eb" }}><use href="#cargo-box" x="188" y="312" /><use href="#cargo-box" x="266" y="310" /><use href="#cargo-box" x="344" y="308" /><use href="#cargo-box" x="422" y="306" /><use href="#cargo-box" x="500" y="304" /></g>
          <g style={{ color: "#0284c7" }}><use href="#cargo-box" x="224" y="250" /><use href="#cargo-box" x="302" y="248" /><use href="#cargo-box" x="380" y="246" /><use href="#cargo-box" x="458" y="244" /></g>
          <g style={{ color: "#3b5998" }}><use href="#cargo-box" x="208" y="250" /><use href="#cargo-box" x="286" y="248" /><use href="#cargo-box" x="364" y="246" /></g>
          <g style={{ color: "#1d4ed8" }}><use href="#cargo-box" x="194" y="285" /><use href="#cargo-box" x="272" y="283" /><use href="#cargo-box" x="350" y="281" /></g>
          <g style={{ color: "#1e3a8a" }}><use href="#cargo-box" x="242" y="220" /><use href="#cargo-box" x="320" y="218" /><use href="#cargo-box" x="398" y="216" /></g>
          <g style={{ color: "#3b82f6" }}><use href="#cargo-box" x="228" y="180" /><use href="#cargo-box" x="306" y="178" /></g>
          <g style={{ color: "#e2eaf8" }}><use href="#cargo-box" x="389" y="177" /><use href="#cargo-box" x="467" y="175" /></g>
          <g style={{ color: "#0746d3" }}><use href="#cargo-box" x="253" y="140" /><use href="#cargo-box" x="331" y="138" /></g>

          <path d="m590 278 68-10 31 126-74 10Z" fill="#d8e3f5" />
          <path d="m589 278 31-31 69-10-32 31Z" fill="#f3f6fc" />
          <path d="m620 247 69-10 31 126-33 31Z" fill="#9fb2d4" />
          <path d="m604 280 13-14 65 10-13 14Z" fill="#0a1945" />
          <path d="m611 298 13-14 65 10-13 14Z" fill="#132b6b" />
          <path d="m619 316 13-14 65 10-13 14Z" fill="#132b6b" />
          <path d="m626 334 13-14 65 10-13 14Z" fill="#132b6b" />
          <path d="m646 241 5-53 8-2-4 56Z" fill="#a8bce0" />
          <path d="m653 187 20-5-4 14-18 4Z" fill="#2967ff" />
          <path d="m184 350 504-7 21 9-525 6Z" fill="#e5ecf8" opacity=".18" />

          <g transform="translate(432 291)"><circle r="18" fill="#030829" stroke="#38bdf8" strokeOpacity=".55" /><circle r="4" fill="#38bdf8" filter="url(#node-glow)" /><path d="M0-24v7M0 17v7M-24 0h7M17 0h7" stroke="#38bdf8" strokeOpacity=".7" /></g>
          <g transform="translate(339 219)"><circle r="12" fill="#030829" stroke="#3b82f6" strokeOpacity=".75" /><circle r="3" fill="#60a5fa" filter="url(#node-glow)" /></g>
        </g>

        <g fill="#8aa1c7" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="1">
          <text x="74" y="175">SURABAYA</text><text x="585" y="138">ROTTERDAM</text>
        </g>
      </svg>

      <div className="hud-card absolute right-0 top-6 z-[6] w-[196px] p-3 sm:top-8 sm:w-[228px] sm:p-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[#8aa1c7]">
          <span data-demo>Vessel / DEMO-0001</span><span data-production>Esensial Ocean · FCL</span><span className="text-brand-cyan" data-demo>● Data demo</span>
        </div>
        <p className="mt-2 text-xs font-bold text-white sm:mt-2.5 sm:text-sm" data-demo>Kapal DEMO-0001</p>
        <p className="mt-2 text-xs font-bold text-white sm:mt-2.5 sm:text-sm" data-production>MV Esensial Nusantara</p>
        <p className="mt-1 font-mono text-[8px] text-[#9eb3d6] sm:text-[9px]">Surabaya → Singapura → Rotterdam</p>
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-2.5 sm:mt-3.5 sm:gap-3 sm:pt-3">
          <div><span className="font-mono text-[7px] uppercase tracking-wider text-[#7a91b8]">Status</span><strong className="mt-1 block whitespace-nowrap font-mono text-[9.5px] font-medium text-white sm:text-[11px]">Sesuai jadwal<span data-demo> · demo</span></strong></div>
          <div><span className="font-mono text-[7px] uppercase tracking-wider text-[#7a91b8]">ETA</span><strong className="mt-1 block whitespace-nowrap font-mono text-[9.5px] font-medium text-white sm:text-[11px]">28 Nov, 14.20<span data-demo> · demo</span></strong></div>
        </div>
      </div>

      <div className="hud-card absolute bottom-4 left-0 z-[6] w-[184px] p-3 sm:bottom-14 sm:w-[238px] sm:p-4">
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-[#8aa1c7]"><span>Telemetri<span data-demo> · demo</span></span><span>68%</span></div>
        <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-3.5 sm:gap-2">
          <div><span className="font-mono text-[7px] uppercase text-[#7a91b8]">Speed</span><strong className="mt-1 block whitespace-nowrap font-mono text-[11.5px] font-medium text-white sm:text-[14px]">24,6 <span className="text-[8px] text-[#96add1] sm:text-[9px]">kn</span></strong></div>
          <div><span className="font-mono text-[7px] uppercase text-[#7a91b8]">Distance</span><strong className="mt-1 block whitespace-nowrap font-mono text-[11.5px] font-medium text-white sm:text-[14px]">2.410 <span className="text-[8px] text-[#96add1] sm:text-[9px]">nm</span></strong></div>
          <div><span className="font-mono text-[7px] uppercase text-[#7a91b8]">Temp</span><strong className="mt-1 block whitespace-nowrap font-mono text-[11.5px] font-medium text-white sm:text-[14px]">22°C</strong></div>
        </div>
        <div className="mt-3.5 h-[3px] overflow-hidden rounded-full bg-white/10 sm:mt-4"><div className="h-full w-[68%] bg-brand-cyan" /></div>
      </div>

      <div className="hud-card absolute bottom-24 right-0 z-[6] w-[176px] border-[#2967ff]/35 bg-[#041038]/[0.86] p-3 sm:bottom-16 sm:w-[238px] sm:p-4">
        <div className="flex items-center gap-2.5 text-[#dbe8ff]">
          <span className="grid h-[30px] w-[30px] place-items-center rounded-md border border-[#2967ff]/40 bg-[#0746d3]/25 text-[#60a5fa]"><Thermometer className="h-4 w-4" /></span>
          <span>
            <strong className="block text-[11px]">Pantau kontainer</strong>
            <small className="mt-1 block font-mono text-[8px] text-[#8ea8d6]">
              <span data-demo>DEMO 2048 · Bay 07</span>
              <span data-production>Bay 07</span>
            </small>
          </span>
        </div>
        <p className="mt-3 text-[11px] leading-5 text-[#b8caec]">Suhu reefer terjaga stabil. Jika ada deviasi di pelabuhan transit, PIC kami mengabari lebih awal sebelum jadwal terdampak.</p>
        <a href="/tracking" className="mt-3 inline-flex items-center gap-1.5 font-mono text-[9px] font-semibold text-[#60a5fa] transition-colors hover:text-white">Lihat detail <Radio className="h-3 w-3" /></a>
      </div>
    </div>
  );
}
