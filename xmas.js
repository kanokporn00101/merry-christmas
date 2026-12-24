/* ฉากเปิด: จดหมายไทย→จีน → ลอยเข้าหน้าต่าง → ต้นคริสต์มาสและของขวัญ
   รูปในกล่องของขวัญ: วางไฟล์ชื่อ me.jpg ไว้โฟลเดอร์เดียวกับไฟล์นี้ */
(() => {
  "use strict";
  const PHOTO = "me.jpg";
  const css = `
#xm{position:fixed;inset:0;z-index:15;overflow:hidden auto;font-family:'Kanit',sans-serif;color:#fff;background:linear-gradient(#0b1638,#2b3566 70%,#6d6a93)}
#xm .sc{display:none;min-height:100%;flex-direction:column;align-items:center;justify-content:center;padding:64px 12px 24px;text-align:center;position:relative}
#xm .sc.on{display:flex;animation:xin .9s ease}
#xm svg.art{width:min(96vw,720px);max-height:70vh}
#xm .cap{font-size:1.15rem;margin:8px 0 0;color:#ffe9bd}
#xm .skip{position:fixed;left:14px;top:18px;z-index:3}
#xm .sc3{background:linear-gradient(#c9c6c4,#8d8a8c 45%,#cfd6e6 75%,#eef2fb);justify-content:flex-start}
#xm .woods{position:absolute;inset:0;width:100%;height:100%}
#xm .tree{position:relative;font-family:'Noto Serif SC',serif;line-height:1.55;font-size:clamp(1.35rem,6.4vw,2.7rem);text-shadow:0 2px 6px #000a,0 0 18px #0008}
#xm .tree span{display:block;white-space:nowrap;opacity:0}
#xm .sc3.on .tree span{animation:xin .8s ease forwards;animation-delay:calc(var(--i)*.45s)}
#xm .row-x{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:6px;max-width:100%}
#xm .tree .trunk{width:1.15em;height:1.7em;margin:0 auto;border-radius:3px 3px 8px 8px;background:repeating-linear-gradient(90deg,#0000 0 6px,#0003 6px 8px),linear-gradient(90deg,#3f2416,#8a5630 45%,#4a2a19);box-shadow:0 12px 0 -4px #fff,0 6px 14px #0008}
#xm .star{font-size:1.5em;color:#ffd54a;text-shadow:0 0 20px #ffd54a}
#xm .gift{position:relative;border:0;background:none;padding:0;flex:none;cursor:pointer;animation:hop 1.8s ease-in-out infinite}
#xm .gift svg{width:clamp(74px,21vw,140px);display:block;filter:drop-shadow(0 12px 10px #0006)}
#xm .hint{position:relative;background:#8e0b20dd;border-radius:99px;padding:4px 18px;margin-top:8px}
#xm .modal-x{position:fixed;inset:0;z-index:4;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;background:#080c20e6;padding:16px}
#xm .modal-x.on{display:flex}
#xm .card-p{position:relative;background:#fffaf0;padding:12px 12px 16px;border-radius:8px;color:#8e0b20;width:min(82vw,340px);box-shadow:0 0 60px #ffd27a88;animation:pop .8s cubic-bezier(.2,1.5,.4,1)}
#xm .card-p img{width:100%;max-height:55vh;object-fit:cover;border-radius:4px;display:block}
#xm .bow{position:absolute;width:170px;left:50%;top:-48px;transform:translateX(-50%);z-index:1}
#xm .fly{animation:fly 4.5s ease-in-out forwards;offset-path:none;offset-rotate:0deg}
#xm .bob{animation:hop 2s ease-in-out infinite}
#xm .wind{animation:wind 1.2s linear infinite alternate}
@keyframes wind{to{transform:translate(-14px,8px)}}
#xm svg.art *{stroke-linejoin:round;stroke-linecap:round}
#xm .santa{animation:santa 5.2s ease-in-out forwards}
#xm .drop{animation:drop 5.2s ease-in-out forwards;transform-origin:0 0}
@keyframes santa{0%{transform:translate(-160px,60px)}40%{transform:translate(170px,175px)}60%{transform:translate(185px,160px)}100%{transform:translate(880px,-40px)}}
@keyframes drop{0%{transform:translate(-180px,15px) scale(.6)}40%{transform:translate(150px,130px) scale(.6)}60%{transform:translate(190px,115px) scale(.8)}78%{transform:translate(320px,190px) rotate(14deg)}100%{transform:translate(440px,278px) scale(.6)}}
@keyframes fly{from{offset-distance:0%}to{offset-distance:100%}}
@keyframes enter{0%{transform:translate(-40px,80px) rotate(-18deg) scale(1.3)}40%{transform:translate(170px,190px) rotate(12deg)}70%{transform:translate(270px,120px) rotate(-8deg) scale(.9)}100%{transform:translate(440px,278px) scale(.25);opacity:0}}
@keyframes xin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes hop{50%{transform:translateY(-9px)}}
@keyframes pop{from{transform:scale(.1) rotate(-12deg);opacity:0}}
@keyframes snow{to{transform:translateY(108vh) translateX(30px)}}
#xm i:not(.bi){position:fixed;top:-10px;width:6px;height:6px;border-radius:50%;background:#fff;pointer-events:none;animation:snow linear infinite}
@media(prefers-reduced-motion:reduce){#xm *{animation-duration:.01s!important;animation-iteration-count:1!important;animation-delay:0s!important}#xm i:not(.bi){display:none}}`;

  const mail = `<g><rect x="-34" y="-22" width="68" height="44" rx="4" fill="#fff6e4" stroke="#c8102e" stroke-width="2"/><path d="M-34-20L0 6L34-20" fill="none" stroke="#c8102e" stroke-width="2"/><path d="M0 16C-18 5-9-6 0 3C9-6 18 5 0 16Z" fill="#c8102e"/></g>`;
  const P = (lon, lat) => {
    const r = Math.PI / 180,
      a = lat * r,
      b = (lon - 102) * r,
      c = 24 * r;
    return [
      360 + 195 * Math.cos(a) * Math.sin(b),
      215 -
        195 *
          (Math.cos(c) * Math.sin(a) - Math.sin(c) * Math.cos(a) * Math.cos(b)),
    ].map((v) => v.toFixed(1));
  };
  const land = (t) =>
    soft(
      t.split(" ").map((p) => P(...p.split(",").map(Number)).join(" ")),
      true,
    );
  const asia = land(
    "35,36 40,45 30,60 40,68 70,73 105,77 140,73 175,68 160,60 142,59 135,44 129,35 126,39 121,40 118,38 122,31 120,25 110,21 106,20 109,12 105,9 100,13 100,7 104,1 98,8 97,17 90,22 80,13 77,8 72,20 66,25 57,25 52,17 43,13 35,28",
  );
  const isles = [
    "95,5 106,-6 104,-1",
    "109,1 117,7 118,0 114,-4",
    "105,-7 115,-8 106,-6",
    "130,31 141,36 142,45 137,37",
    "120,18 126,7 122,14",
    "114,-22 130,-12 143,-11 153,-28 140,-38 116,-34",
    "80,10 82,7 80,6",
  ]
    .map(land)
    .join("");
  const china = land(
    "75,39 87,49 98,42 111,44 120,53 134,48 122,40 118,38 122,31 120,25 110,21 106,23 98,24 92,28 79,32",
  );
  const thai = land(
    "98,19 100,20 104,18 105,14 102,12 100,13 100,7 98,9 99,14",
  );
  const th = P(100.5, 14),
    cn = P(116, 40);
  const route = `M${th.join(" ")} Q${+th[0] - 30} ${+cn[1] - 90} ${cn.join(" ")}`;
  const pin = ([x, y], text, dx) =>
    `<circle cx="${x}" cy="${y}" r="7" fill="#e0243c" stroke="#fff" stroke-width="3"/><text x="${+x + dx}" y="${+y + 6}" text-anchor="${dx < 0 ? "end" : "start"}" fill="#fff" font-size="21" stroke="#0b1638" stroke-width="4" paint-order="stroke">${text}</text>`;
  const globe = (
    fly,
  ) => `<svg class="art" viewBox="0 0 720 420"><defs><radialGradient id="sea" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6fc3f0"/><stop offset=".6" stop-color="#2469b3"/><stop offset="1" stop-color="#0b2458"/></radialGradient><radialGradient id="shade" cx=".35" cy=".3" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000418" stop-opacity=".6"/></radialGradient></defs>
    <circle cx="360" cy="215" r="204" fill="#8fd0ff" opacity=".18"/><circle cx="360" cy="215" r="195" fill="url(#sea)"/>
    <g fill="#6fae6a" stroke="#cfe8b0" stroke-width="1" stroke-linejoin="round"><path d="${asia}${isles}"/><path d="${china}" fill="#e8b95a"/><path d="${thai}" fill="#f08a5d"/></g>
    <circle cx="360" cy="215" r="195" fill="url(#shade)"/>
    <path d="${route}" fill="none" stroke="#fff3c4" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
    ${pin(th, "ไทย 泰国", -14)}${pin(cn, "จีน 中国", 14)}
    ${fly ? `<g class="fly" style="offset-path:path('${route}')">${mail}</g>` : `<g transform="translate(${th[0]} ${+th[1] + 38}) scale(.8)"><g class="bob">${mail}</g></g>`}</svg>`;
  function soft(pts, closed) {
    const p = pts.map((v) => v.split(" ").map(Number));
    const mid = (a, b) => `${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`;
    const n = p.length;
    let d = "M" + (closed ? mid(p[n - 1], p[0]) : p[0].join(" "));
    for (let i = closed ? 0 : 1; i < (closed ? n : n - 1); i++)
      d += `Q${p[i].join(" ")} ${mid(p[i], p[(i + 1) % n])}`;
    return d + (closed ? "Z" : "L" + p[n - 1].join(" "));
  }
  const windMap = () => {
    const XY = (lon, lat) =>
      `${(218 + (lon - 100.5) * 46.9).toFixed(0)} ${(552 - (lat - 13.75) * 49.5).toFixed(0)}`;
    const path = (t, closed) =>
      soft(
        t.split(" ").map((p) => XY(...p.split(",").map(Number))),
        closed,
      );
    const main = path(
      "94,28 122,28 122,25.2 119.5,25.3 117,23.5 114.3,22.6 113,22.1 110.5,21.3 110,20.3 109.6,21.5 108,21.6 106.7,20.7 105.9,19.8 105.7,18.8 106.6,17.6 108.3,16.1 109.2,14 109.4,12 108,10.8 106.5,9.5 104.8,8.6 105,10.2 103,10.8 102.5,12.2 101,12.7 100.5,13.5 100,13.3 99.2,10 100.5,7.5 99,8 98.3,10 98,13 97.5,16.5 95,16 94,19",
      true,
    );
    const hainan = path(
      "108.7,19.3 109.5,20 110.7,20.1 111,19.6 110.4,18.5 109.4,18.2 108.7,18.6",
      true,
    );
    const borders = [
      path("100.1,20.3 101,21.2 102.1,22.4 104,22.8 106.7,22.9 108,21.6"),
      path(
        "102.1,22.4 103,20.9 104.6,20.3 104,19.3 105.2,18.7 106.5,17 107.5,15.5 107.6,14.7 107.5,13 106,11.7 104.5,10.4",
      ),
      path(
        "100.1,20.3 101.2,19.5 101,17.6 102.6,18 103.4,18.4 104.7,17.4 104.8,16 105.6,15 105.2,14.3 103,14.3 102.4,13.6 102.5,12.2",
      ),
    ].join("");
    let wind = "";
    for (let i = 0; i < 90; i++) {
      const x = 590 + ((i * 137) % 340),
        y = 180 + ((i * 89) % 400);
      if (x + y > 870)
        wind += `M${x} ${y}q-${7 + (i % 4) * 3} ${1 + (i % 4)} -${14 + (i % 4) * 6} ${9 + (i % 4) * 4}`;
    }
    const route = "M367 408Q540 170 813 96";
    const label = (lon, lat, t, size = 19) =>
      `<text x="${XY(lon, lat).split(" ")[0]}" y="${XY(lon, lat).split(" ")[1]}" font-size="${size}">${t}</text>`;
    const dot = ([lon, lat, t]) =>
      `<circle cx="${XY(lon, lat).split(" ")[0]}" cy="${XY(lon, lat).split(" ")[1]}" r="4" fill="#b9a8ff"/>${label(lon, lat + 0.22, t, 17)}`;
    return `<svg class="art" viewBox="260 20 660 580" style="border-radius:18px"><defs><linearGradient id="wsea" x1="0" y1="1" x2="1" y2="0"><stop offset=".3" stop-color="#3d6fb5"/><stop offset=".55" stop-color="#63c6c0"/><stop offset=".75" stop-color="#a8e39a"/><stop offset="1" stop-color="#eef08e"/></linearGradient></defs>
      <rect x="0" y="0" width="1080" height="650" fill="url(#wsea)"/>
      <path class="wind" d="${wind}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <g fill="#5a57ac" stroke="#aeb4ee" stroke-width="2" stroke-linejoin="round"><path d="${main}"/><path d="${hainan}"/></g>
      <path d="${borders}" fill="none" stroke="#aeb4ee" stroke-width="1.2" opacity=".5"/>
      <g fill="#fff" text-anchor="middle" stroke="#1d2148" stroke-width="3" paint-order="stroke">
        <g opacity=".65">${label(102, 15.6, "THAILAND")}$</g>
        ${[
          [103.7, 16, "Maha Sarakham "],
          [113.26, 23.13, "Guangzhou 广州"],
        ]
          .map(dot)
          .join("")}</g>
      <path d="${route}" fill="none" stroke="#ffe9bd" stroke-width="12" opacity=".25" stroke-linecap="round"/><path d="${route}" fill="none" stroke="#fff8e8" stroke-width="3" stroke-linecap="round"/>
      <rect x="503" y="192" width="124" height="38" rx="19" fill="#262b31"/><text x="565" y="218" text-anchor="middle" fill="#fff" font-size="20">1,210 km</text>
      <g class="fly" style="offset-path:path('${route}')">${mail}</g></svg>`;
  };
  const trunks = [4, 11, 19, 31, 68, 80, 89, 96]
    .map(
      (x, i) =>
        `<path d="M${x * 4} 800Q${x * 4 + (i % 2 ? -14 : 14)} 400 ${x * 4 + (i % 2 ? 9 : -6)} 0M${x * 4} ${180 + i * 45}q${i % 2 ? -12 : 12}-50 ${i % 2 ? -45 : 45}-70M${x * 4} ${350 + i * 30}q${i % 2 ? 10 : -10}-44 ${i % 2 ? 38 : -38}-60" stroke="#4a403f" stroke-width="${3 + (i % 3) * 3}" stroke-linecap="round" fill="none" opacity=".45"/>`,
    )
    .join("");
  const lines = [
    "你",
    "爱你",
    "我爱你",
    "我很爱你",
    "我真的很爱你",
    "我是真的很爱你",
  ];
  const bow = `<svg class="bow" viewBox="0 0 170 90" aria-hidden="true"><g fill="#d3132f" stroke="#8e0b20" stroke-width="2"><path d="M80 40L52 88l16-6 8 8 14-44zM90 40l28 48-16-6-8 8-14-44z"/><path d="M85 40C55-5 5 5 14 40s50 22 71 0zM85 40c30-45 80-35 71 0s-50 22-71 0z"/><rect x="72" y="27" width="26" height="28" rx="9"/></g></svg>`;

  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div id="xm">
  <button type="button" class="btn btn-sm btn-outline-light skip">跳过 ›</button>
  <section class="sc on">${globe(false)}
    <button type="button" class="btn btn-danger btn-lg rounded-pill px-4 mt-3 start">领取BB的来信 <i class="bi bi-envelope-heart-fill" aria-hidden="true"></i></button>
  </section>
  <section class="sc">${windMap()}
    <p class="cap">信件正在寄给BB…</p>
  </section>
  <section class="sc">
    <svg class="art" viewBox="0 0 720 420" style="border-radius:18px"><defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1233"/><stop offset="1" stop-color="#4b4f86"/></linearGradient><radialGradient id="warm"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient><linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>
      <rect width="720" height="420" fill="url(#nsky)"/><circle cx="105" cy="80" r="34" fill="#fff3cf"/><circle cx="120" cy="70" r="30" fill="#111a40"/>
      <path d="M0 330Q170 270 340 335T720 310V420H0Z" fill="#aab5da"/><g transform="translate(105 368) scale(1.1)"><rect x="-7" y="-5" width="14" height="30" fill="#5a3a28"/><path d="M0-150L38-90H18L55-45H28L68 0H-68L-28-45H-55L-18-90H-38Z" fill="#1f4d45" stroke="#1f4d45" stroke-width="12"/><path d="M0-150L38-90Q18-103 8-90T-38-90Z M-28-45Q0-60 28-45L18-57H-18Z" fill="#fff"/></g><g transform="translate(200 362) scale(0.7)"><rect x="-7" y="-5" width="14" height="30" fill="#5a3a28"/><path d="M0-150L38-90H18L55-45H28L68 0H-68L-28-45H-55L-18-90H-38Z" fill="#1f4d45" stroke="#1f4d45" stroke-width="12"/><path d="M0-150L38-90Q18-103 8-90T-38-90Z M-28-45Q0-60 28-45L18-57H-18Z" fill="#fff"/></g><g transform="translate(668 372) scale(0.95)"><rect x="-7" y="-5" width="14" height="30" fill="#5a3a28"/><path d="M0-150L38-90H18L55-45H28L68 0H-68L-28-45H-55L-18-90H-38Z" fill="#1f4d45" stroke="#1f4d45" stroke-width="12"/><path d="M0-150L38-90Q18-103 8-90T-38-90Z M-28-45Q0-60 28-45L18-57H-18Z" fill="#fff"/></g>
      <path d="M545 75h38v80h-38z" fill="#7a2f2c"/><path d="M540 68h48v14h-48z" fill="#fff"/><path d="M564 60q-18-18 0-30t4-28" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".3"/>
      <path d="M270 170H610V385H270Z" fill="#a4483d"/><path d="M270 195H610M270 214H610M270 233H610M270 252H610M270 271H610M270 290H610M270 309H610M270 328H610M270 347H610M270 366H610" stroke="#7d302b" stroke-width="2" opacity=".45"/>
      <path d="M232 188Q340 125 440 48Q540 125 648 188Z" fill="#4a2b45" stroke="#4a2b45" stroke-width="8"/><path d="M232 190Q345 128 440 50Q535 128 648 190" fill="none" stroke="#f7f9ff" stroke-width="22"/>
      <g fill="#f7f9ff"><circle cx="250" cy="190" r="11"/><circle cx="269" cy="190" r="11"/><circle cx="288" cy="190" r="11"/><circle cx="307" cy="190" r="11"/><circle cx="326" cy="190" r="11"/><circle cx="345" cy="190" r="11"/><circle cx="364" cy="190" r="11"/><circle cx="383" cy="190" r="11"/><circle cx="402" cy="190" r="11"/><circle cx="421" cy="190" r="11"/><circle cx="440" cy="190" r="11"/><circle cx="459" cy="190" r="11"/><circle cx="478" cy="190" r="11"/><circle cx="497" cy="190" r="11"/><circle cx="516" cy="190" r="11"/><circle cx="535" cy="190" r="11"/><circle cx="554" cy="190" r="11"/><circle cx="573" cy="190" r="11"/><circle cx="592" cy="190" r="11"/><circle cx="611" cy="190" r="11"/><circle cx="630" cy="190" r="11"/></g>
      <circle cx="440" cy="135" r="24" fill="url(#lit)" stroke="#f7e3c0" stroke-width="6"/><path d="M440 111v48M416 135h48" stroke="#8a5a24" stroke-width="3"/>
      <path d="M290 385V285q32-40 64 0v100Z" fill="#5d3322" stroke="#f7e3c0" stroke-width="5"/><circle cx="322" cy="295" r="15" fill="none" stroke="#2f7d4f" stroke-width="9"/><circle cx="322" cy="310" r="6" fill="#e0243c"/><circle cx="342" cy="335" r="4" fill="#ffd36b"/>
      <ellipse cx="440" cy="280" rx="170" ry="125" fill="url(#warm)"/>
      <rect x="370" y="220" width="140" height="115" fill="url(#lit)" stroke="#f7e3c0" stroke-width="7"/>
      <path d="M373 223h45q-5 55-45 75ZM507 223h-45q5 55 45 75Z" fill="#c8102e"/>
      <path d="M367 218l-42 14v120l42-15ZM513 218l42 14v120l-42-15Z" fill="#2f6b5c" stroke="#f7e3c0" stroke-width="4"/>
      <rect x="358" y="336" width="164" height="14" rx="7" fill="#fff"/>
      <path d="M258 200Q350 232 440 200T622 200" fill="none" stroke="#2c2440" stroke-width="2"/>
      <g fill="#ffe27a"><circle cx="280" cy="209" r="5"/><circle cx="325" cy="216" r="5"/><circle cx="375" cy="213" r="5"/><circle cx="505" cy="213" r="5"/><circle cx="555" cy="216" r="5"/><circle cx="600" cy="208" r="5"/></g>
      <path d="M0 385Q180 362 330 384T720 378V420H0Z" fill="#eef2fb"/><g class="enter"><g class="santa"><g><path d="M-30 0Q30-10 95 0" stroke="#ffd36b" stroke-width="3" fill="none"/><g transform="translate(75 -5)"><path d="M-2 14l-10 24M8 16l-2 24M30 16l8 22M40 12l14 20" stroke="#6b4226" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="20" cy="8" rx="30" ry="15" fill="#9a6236"/><path d="M38 6L50-20" stroke="#9a6236" stroke-width="14" stroke-linecap="round"/><ellipse cx="55" cy="-23" rx="16" ry="11" fill="#9a6236"/><path d="M48-32q-10-14-4-26M46-45l-9-7M55-33q2-16 14-24M63-46l11-1" stroke="#e8c99a" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="56" cy="-26" r="2.5" fill="#222"/><circle cx="71" cy="-21" r="5" fill="#ff3b30"/></g><circle cx="-62" cy="-12" r="20" fill="#8a5a24"/><path d="M-45 8q-2-40 18-40t20 40Z" fill="#d3132f"/><circle cx="-26" cy="-42" r="13" fill="#ffd9bd"/><path d="M-39-40q13 34 26 0q-13 12-26 0Z" fill="#fff"/><path d="M-40-48q6-30 34-20l8 14-14-4-2 10Z" fill="#d3132f"/><path d="M-41-49h27" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="2" cy="-53" r="6" fill="#fff"/><circle cx="-21" cy="-44" r="2" fill="#222"/><path d="M-18-18L2-30" stroke="#d3132f" stroke-width="10" stroke-linecap="round"/><path d="M-82-14q4 30 26 30H-4q22 0 20-28Q4 6-20 4T-82-14Z" fill="#b30f28" stroke="#ffd36b" stroke-width="3"/><path d="M-78 30H10q18 0 16-16M-55 16v14M-10 16v14" stroke="#ffd36b" stroke-width="5" stroke-linecap="round" fill="none"/></g></g><g class="drop">${mail}</g></g></svg>
    <p class="cap">…圣诞老人和驯鹿把信送到你的窗前</p>
  </section>
  <section class="sc sc3">
    <svg class="woods" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="270" cy="200" r="110" fill="#fff0b8" opacity=".45"/><circle cx="270" cy="200" r="22" fill="#fffbe0"/>${trunks}<path d="M0 660Q180 620 400 670V800H0Z" fill="#f4f6fd"/></svg>
    <div class="row-x">
    <div class="tree" lang="zh-CN"><span class="star" style="--i:0"><i class="bi bi-star-fill" aria-hidden="true"></i></span>${lines.map((t, i) => `<span style="--i:${i + 1}">${t}</span>`).join("")}<span class="trunk" style="--i:7" aria-hidden="true"></span></div>
      <button type="button" class="gift" aria-label="เปิดกล่องของขวัญ"><svg viewBox="0 0 160 140"><path d="M20 55h120v80H20z" fill="#c8102e"/><path d="M12 36h136v26H12z" fill="#e0243c"/><path d="M68 36h24v99H68z" fill="#ffd36b"/><path d="M80 36C55-4 25 14 45 32zM80 36c25-40 55-22 35-4z" fill="#ffd36b"/></svg></button>
    </div>
    
    <button type="button" class="btn btn-danger rounded-pill mt-3 position-relative go">看信再看一次 <i class="bi bi-envelope-heart-fill" aria-hidden="true"></i></button>
  </section>
  <div class="modal-x" role="dialog" aria-label="ของขวัญ">
    <div class="card-p mt-5">${bow}<img alt="ของขวัญของเธอคือฉัน" src="${PHOTO}">
      <label class="btn btn-outline-danger w-100 my-4" hidden>เลือกรูปของฉัน<input type="file" accept="image/*" hidden></label>
      <div class="fs-5 mt-2" lang="zh-CN">我把自己送给你哈哈哈哈 <i class="bi bi-heart-fill" aria-hidden="true"></i></div></div>
    <button type="button" class="btn btn-outline-light close-x">关闭礼物盒</button>
  </div></div>`,
  );

  const root = document.getElementById("xm"),
    q = (s) => root.querySelector(s);
  const scenes = root.querySelectorAll(".sc");
  let timers = [];
  const show = (n) =>
    scenes.forEach((s, i) => s.classList.toggle("on", i === n));
  const finish = () => {
    timers.forEach(clearTimeout);
    show(3);
    q(".skip").hidden = true;
  };
  q(".start").onclick = () => {
    show(1);
    timers = [setTimeout(() => show(2), 4800), setTimeout(finish, 10500)];
  };
  q(".skip").onclick = finish;
  q(".gift").onclick = () => q(".modal-x").classList.add("on");
  q(".close-x").onclick = () => q(".modal-x").classList.remove("on");
  q(".go").onclick = () => {
    timers.forEach(clearTimeout);
    show(0);
    q(".skip").hidden = false;
    root.scrollTop = 0;
  };

  const img = q(".card-p img"),
    pick = q(".card-p label");
  const missing = () => {
    img.hidden = true;
    pick.hidden = false;
  };
  img.onerror = missing;
  if (img.complete && !img.naturalWidth) missing();
  pick.querySelector("input").onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    img.src = URL.createObjectURL(f);
    img.hidden = false;
    pick.hidden = true;
  };

  for (let i = 0; i < 40; i++) {
    const s = document.createElement("i");
    s.style.cssText = `left:${Math.random() * 100}%;opacity:${0.4 + Math.random() * 0.6};animation-duration:${6 + Math.random() * 8}s;animation-delay:-${Math.random() * 10}s`;
    root.appendChild(s);
  }
})();
