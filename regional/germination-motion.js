(() => {
  const hero = document.querySelector(".hero");
  if (!hero || hero.querySelector(".growth-scene")) return;
  const style = document.createElement("style");
  style.textContent =
    ".growth-hero{position:relative;isolation:isolate;overflow:hidden;min-height:224px;padding:28px 30px;border:1px solid #d7e9dc;border-radius:22px;background:linear-gradient(108deg,#eaf5ed 0%,#f4f8f1 52%,#dcefe2 100%);box-shadow:0 12px 34px #174a3210}" +
    ".growth-hero>*:not(.growth-scene){position:relative;z-index:2}.growth-hero>div:first-child{max-width:68%}" +
    ".growth-hero h1{color:#163d30}.growth-hero p{color:#536c60}.growth-hero .pill{background:#d9eddf;color:#176344}" +
    ".growth-scene{position:absolute;z-index:1;right:0;top:0;width:49%;height:100%;pointer-events:none;overflow:hidden}.growth-scene svg{width:100%;height:100%;display:block}" +
    ".growth-rain{stroke:#64a9c5;stroke-width:2.2;stroke-linecap:round;opacity:.62;animation:fc-rain 1.55s linear infinite}.growth-rain:nth-of-type(2n){animation-delay:-.7s;opacity:.42}.growth-rain:nth-of-type(3n){animation-delay:-1.1s}" +
    "@keyframes fc-rain{0%{transform:translateY(-18px);opacity:0}18%{opacity:.7}100%{transform:translateY(42px);opacity:0}}" +
    ".growth-sun{transform-origin:76% 22%;animation:fc-sun 5s ease-in-out infinite}@keyframes fc-sun{0%,100%{opacity:.48;transform:scale(.96)}50%{opacity:.8;transform:scale(1.05)}}" +
    ".growth-seed{transform-origin:50% 78%;animation:fc-seed 4s ease-in-out infinite}@keyframes fc-seed{0%,35%,100%{transform:rotate(0)}48%{transform:rotate(-4deg)}58%{transform:rotate(2deg)}}" +
    ".growth-shoot{stroke-dasharray:120;stroke-dashoffset:120;animation:fc-shoot 5.5s ease-out infinite}@keyframes fc-shoot{0%,12%{stroke-dashoffset:120}62%,88%,100%{stroke-dashoffset:0}}" +
    ".growth-leaf{transform-box:fill-box;transform-origin:bottom center;animation:fc-leaf 5.5s ease-in-out infinite}@keyframes fc-leaf{0%,48%{transform:scale(.15);opacity:0}68%,100%{transform:scale(1);opacity:1}}" +
    ".growth-root{stroke-dasharray:90;stroke-dashoffset:90;animation:fc-root 5.5s ease-out infinite}@keyframes fc-root{0%,28%{stroke-dashoffset:90}70%,100%{stroke-dashoffset:0}}" +
    "@media(max-width:760px){.growth-hero{min-height:230px;padding:23px 19px}.growth-hero>div:first-child{max-width:82%}.growth-scene{width:64%;opacity:.48;right:-8%}}" +
    "@media(max-width:480px){.growth-hero{padding:20px 16px;min-height:246px}.growth-hero>div:first-child{max-width:100%}.growth-scene{width:76%;opacity:.24;right:-18%}}" +
    "@media(prefers-reduced-motion:reduce){.growth-rain,.growth-sun,.growth-seed,.growth-shoot,.growth-leaf,.growth-root{animation:none!important}.growth-shoot,.growth-root{stroke-dashoffset:0}}";
  document.head.append(style);
  hero.classList.add("growth-hero");
  const scene = document.createElement("div");
  scene.className = "growth-scene";
  scene.setAttribute("aria-hidden", "true");
  scene.innerHTML = '<svg viewBox="0 0 560 270" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fc-soil" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9a704c"/><stop offset="1" stop-color="#654a37"/></linearGradient><radialGradient id="fc-glow"><stop stop-color="#fff4bd" stop-opacity=".9"/><stop offset="1" stop-color="#fff4bd" stop-opacity="0"/></radialGradient></defs><circle class="growth-sun" cx="430" cy="55" r="76" fill="url(#fc-glow)"/><g fill="none"><path class="growth-rain" d="M95 16l-7 19M145 2l-7 19M208 22l-7 19M275 7l-7 19M340 26l-7 19M390 4l-7 19M478 18l-7 19M520 2l-7 19"/><path class="growth-rain" d="M55 65l-7 19M120 57l-7 19M185 72l-7 19M250 56l-7 19M315 70l-7 19M370 58l-7 19M445 72l-7 19M505 55l-7 19"/><path class="growth-rain" d="M80 110l-7 19M155 100l-7 19M225 116l-7 19M300 102l-7 19M365 115l-7 19M430 102l-7 19M495 118l-7 19"/></g><path d="M0 179Q95 166 180 177T360 174T560 178V270H0Z" fill="url(#fc-soil)"/><path d="M0 179Q95 166 180 177T360 174T560 178" fill="none" stroke="#b18a5d" stroke-width="5"/><g class="growth-root" fill="none" stroke="#e3c79c" stroke-width="3" stroke-linecap="round"><path d="M280 181Q279 205 264 226Q250 244 248 263"/><path d="M276 202Q248 209 233 229Q222 243 218 255"/><path d="M273 214Q294 224 303 243Q308 252 310 265"/><path d="M250 226Q235 226 222 238"/><path d="M296 237Q318 235 331 251"/></g><g class="growth-seed"><ellipse cx="280" cy="177" rx="21" ry="13" fill="#b77d3e" transform="rotate(-18 280 177)"/><path d="M265 174Q280 159 296 173Q286 188 270 185Z" fill="#d49a55"/><path d="M280 166Q278 175 284 181" fill="none" stroke="#754a2d" stroke-width="2"/></g><path class="growth-shoot" d="M281 169Q280 143 290 122Q298 105 291 86Q287 74 292 59" fill="none" stroke="#287c4e" stroke-width="6" stroke-linecap="round"/><g class="growth-leaf"><path d="M292 112Q252 105 250 78Q278 78 292 112Z" fill="#4c9d5e"/><path d="M291 112Q275 91 258 82" fill="none" stroke="#c5e4b9" stroke-width="2"/></g><g class="growth-leaf" style="animation-delay:.25s"><path d="M291 89Q298 58 331 56Q329 82 291 89Z" fill="#2e8750"/><path d="M292 88Q313 69 326 61" fill="none" stroke="#c5e4b9" stroke-width="2"/></g><g fill="#7fc49a" opacity=".65"><circle cx="207" cy="157" r="3"/><circle cx="355" cy="147" r="2.5"/><circle cx="385" cy="174" r="2"/></g></svg>';
  hero.prepend(scene);
})();
