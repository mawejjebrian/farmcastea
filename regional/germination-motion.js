(() => {
  const hero = document.querySelector(".hero");
  if (!hero || hero.querySelector(".growth-scene")) return;

  const style = document.createElement("style");
  style.textContent = [
    ".growth-hero{position:relative;isolation:isolate;overflow:hidden;min-height:270px;padding:34px 34px 32px;border:1px solid #cfe3d5;border-radius:25px;background:radial-gradient(ellipse at 82% 20%,#fff9dc 0,transparent 31%),linear-gradient(112deg,#edf7ef 0%,#f7faf5 48%,#e2f1e5 100%);box-shadow:0 18px 48px #173f2d12,inset 0 1px #ffffffc9}",
    ".growth-hero:before{content:'';position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(90deg,#f2f8f2 0%,#f2f8f2e8 42%,#f2f8f200 76%)}",
    ".growth-hero>*:not(.growth-scene){position:relative;z-index:2}.growth-hero>div:first-child{max-width:64%}",
    ".growth-hero .eyebrow{color:#34795a;letter-spacing:.16em;font-size:10px}.growth-hero h1{color:#123e30;text-wrap:balance;text-shadow:0 1px #fff8}.growth-hero p{color:#536d60;max-width:610px}.growth-hero .pill{background:#dcefe1;color:#176344;border:1px solid #c4e2cd;box-shadow:0 3px 10px #24583a0b}",
    ".growth-scene{position:absolute;z-index:1;right:-1%;top:0;width:55%;height:100%;pointer-events:none;overflow:hidden}.growth-scene svg{width:100%;height:100%;display:block;filter:drop-shadow(0 8px 14px #224b3010)}",
    ".growth-rain{stroke:#6daec5;stroke-width:2;stroke-linecap:round;opacity:.48;animation:fc-rainfall 1.8s linear infinite}.growth-rain:nth-of-type(2n){animation-delay:-.65s;opacity:.32}.growth-rain:nth-of-type(3n){animation-delay:-1.2s;opacity:.55}",
    "@keyframes fc-rainfall{0%{transform:translate3d(0,-24px,0);opacity:0}18%{opacity:.62}100%{transform:translate3d(-5px,54px,0);opacity:0}}",
    ".growth-cloud{animation:fc-cloud 13s ease-in-out infinite alternate}.growth-cloud.second{animation-duration:17s;animation-delay:-5s}@keyframes fc-cloud{from{transform:translateX(-7px)}to{transform:translateX(12px)}}",
    ".growth-sun{transform-origin:76% 22%;animation:fc-sunrise 7s ease-in-out infinite}@keyframes fc-sunrise{0%,100%{opacity:.48;transform:scale(.96)}50%{opacity:.9;transform:scale(1.06)}}",
    ".growth-seed{transform-origin:50% 78%;animation:fc-seedwake 7s ease-in-out infinite}@keyframes fc-seedwake{0%,30%,100%{transform:rotate(0) translateY(0)}43%{transform:rotate(-5deg) translateY(-2px)}54%{transform:rotate(3deg) translateY(0)}}",
    ".growth-shoot{stroke-dasharray:140;stroke-dashoffset:140;animation:fc-emerge 7s cubic-bezier(.2,.7,.2,1) infinite}@keyframes fc-emerge{0%,13%{stroke-dashoffset:140}58%,84%,100%{stroke-dashoffset:0}}",
    ".growth-leaf{transform-box:fill-box;transform-origin:bottom center;animation:fc-unfurl 7s cubic-bezier(.2,.7,.2,1) infinite}.growth-leaf.left{transform-origin:100% 100%;animation-delay:.18s}.growth-leaf.right{transform-origin:0 100%;animation-delay:.42s}@keyframes fc-unfurl{0%,43%{transform:rotate(-22deg) scale(.08);opacity:0}66%,100%{transform:rotate(0) scale(1);opacity:1}}",
    ".growth-root{stroke-dasharray:110;stroke-dashoffset:110;animation:fc-rooting 7s ease-out infinite}@keyframes fc-rooting{0%,22%{stroke-dashoffset:110}65%,100%{stroke-dashoffset:0}}",
    ".growth-particle{animation:fc-float 4.8s ease-in-out infinite alternate}.growth-particle:nth-child(2n){animation-delay:-2s}@keyframes fc-float{from{transform:translateY(3px);opacity:.28}to{transform:translateY(-7px);opacity:.8}}",
    "@media(max-width:800px){.growth-hero{min-height:250px;padding:26px 24px}.growth-hero>div:first-child{max-width:76%}.growth-scene{width:65%;right:-7%;opacity:.78}}",
    "@media(max-width:520px){.growth-hero{min-height:250px;padding:22px 18px;border-radius:19px}.growth-hero>div:first-child{max-width:100%}.growth-hero:before{background:linear-gradient(90deg,#f2f8f2f5 0%,#f2f8f2df 60%,#f2f8f28a 100%)}.growth-scene{width:78%;right:-19%;opacity:.28}.growth-hero .pill{white-space:normal;max-width:165px;text-align:center;font-size:10px}}",
    "@media(prefers-reduced-motion:reduce){.growth-rain,.growth-cloud,.growth-sun,.growth-seed,.growth-shoot,.growth-leaf,.growth-root,.growth-particle{animation:none!important}.growth-shoot,.growth-root{stroke-dashoffset:0}.growth-leaf{opacity:1;transform:none}}"
  ].join("");
  document.head.append(style);
  hero.classList.add("growth-hero");

  const scene = document.createElement("div");
  scene.className = "growth-scene";
  scene.setAttribute("aria-hidden", "true");
  scene.innerHTML = `
    <svg viewBox="0 0 620 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fc-soil" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a77d55"/><stop offset="1" stop-color="#684b36"/></linearGradient>
        <linearGradient id="fc-leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#82c77d"/><stop offset="1" stop-color="#28794d"/></linearGradient>
        <radialGradient id="fc-sun-glow"><stop stop-color="#fff4c5" stop-opacity=".92"/><stop offset=".55" stop-color="#ffe9a3" stop-opacity=".34"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>
        <linearGradient id="fc-sky-fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>
      <circle class="growth-sun" cx="468" cy="61" r="105" fill="url(#fc-sun-glow)"/>
      <g class="growth-cloud" fill="#fff" opacity=".48"><path d="M365 57c0-11 9-19 20-19 7-17 33-18 43-2 16-5 31 7 31 21z"/></g>
      <g class="growth-cloud second" fill="#fff" opacity=".3"><path d="M115 82c0-8 7-14 15-14 6-13 25-14 33-2 12-4 23 5 23 16z"/></g>
      <g fill="none">
        <path class="growth-rain" d="M70 12l-7 20M123 3l-7 20M179 22l-7 20M235 7l-7 20M294 25l-7 20M350 8l-7 20M410 20l-7 20M470 5l-7 20M535 19l-7 20M585 3l-7 20"/>
        <path class="growth-rain" d="M45 69l-7 20M101 58l-7 20M157 78l-7 20M216 60l-7 20M273 80l-7 20M331 61l-7 20M389 78l-7 20M447 60l-7 20M505 78l-7 20M565 58l-7 20"/>
        <path class="growth-rain" d="M75 120l-7 20M137 108l-7 20M201 126l-7 20M265 110l-7 20M328 128l-7 20M391 108l-7 20M454 127l-7 20M518 110l-7 20M580 125l-7 20"/>
      </g>
      <path d="M0 207Q100 193 205 204T410 201T620 205V300H0Z" fill="url(#fc-soil)"/>
      <path d="M0 207Q100 193 205 204T410 201T620 205" fill="none" stroke="#c49b6a" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 215Q130 207 260 218T620 214" fill="none" stroke="#d9b68b" stroke-opacity=".22" stroke-width="2"/>
      <g class="growth-root" fill="none" stroke="#e7cda7" stroke-width="2.8" stroke-linecap="round">
        <path d="M311 207Q309 234 293 258Q283 275 281 298"/>
        <path d="M306 230Q275 236 258 260Q248 275 244 291"/>
        <path d="M302 244Q330 251 342 273Q348 285 350 298"/>
        <path d="M270 251Q249 250 231 269"/>
        <path d="M334 267Q357 263 375 282"/>
        <path d="M288 268Q270 277 269 294"/>
      </g>
      <g class="growth-seed">
        <ellipse cx="310" cy="205" rx="24" ry="14" fill="#9b6537" transform="rotate(-18 310 205)"/>
        <path d="M291 202Q309 184 328 201Q316 218 296 213Z" fill="#d7a05d"/>
        <path d="M310 191Q307 202 315 211" fill="none" stroke="#81532f" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <path class="growth-shoot" d="M311 197Q307 169 318 145Q329 122 319 99Q314 86 322 65" fill="none" stroke="#28794c" stroke-width="7" stroke-linecap="round"/>
      <g class="growth-leaf left">
        <path d="M319 145Q272 139 264 105Q296 99 319 145Z" fill="url(#fc-leaf)"/>
        <path d="M316 143Q293 119 272 108" fill="none" stroke="#c8e9b8" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <g class="growth-leaf right">
        <path d="M320 111Q332 72 372 69Q367 101 320 111Z" fill="#398d55"/>
        <path d="M322 109Q348 83 365 75" fill="none" stroke="#c8e9b8" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <g class="growth-particle" fill="#78b98a"><circle cx="218" cy="175" r="3"/><circle cx="397" cy="161" r="2.5"/><circle cx="426" cy="192" r="2"/></g>
      <g class="growth-particle" fill="#e5c878"><circle cx="250" cy="58" r="2.4"/><circle cx="400" cy="112" r="2"/><circle cx="535" cy="155" r="2.5"/></g>
      <rect width="620" height="300" fill="url(#fc-sky-fade)" pointer-events="none"/>
    </svg>`;
  hero.prepend(scene);
})();