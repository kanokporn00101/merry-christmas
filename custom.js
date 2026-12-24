/* ===== แก้ตรงนี้ได้เลย ===== */
const MY = {
  bgHouse: "bg-house.png", // รูปแทนภาพบ้าน (แนวนอน)
  bgTree: "bg-tree.png", // พื้นหลังหน้าต้นคริสต์มาส
  soft: 0.2, // ความนุ่มของแสง (0-1)
  music: "music.mp3", // เพลง
  wish: "圣诞节快乐BB\n今年圣诞节，祝你一直好运，身体健康，每一天都开开心心。希望你每天都平平安安，每一年都平安顺遂。愿你在寒冷的冬天里也能感受到温暖，希望你的生活里没有烦恼，每一天都轻松快乐。希望你会喜欢我送给你的猪宝宝礼物，哈哈哈。\n 你也像这首歌一样。\nYou are my home, my home for all seasons.\n你就是我的家，是我在每一个季节里温暖的归宿。无论发生什么，我都想一直陪在你身边，和你一起走过人生的每一个季节。希望从明年的圣诞节开始，以后的每一个节日，我们都能一直陪伴在彼此身边，一起庆祝，一起度过。\n爱你BB  ", // คำอวยพร (\n = ขึ้นบรรทัดใหม่)
};
/* รูปของขวัญใช้ชื่อ me.jpg */

(() => {
  const root = document.getElementById("xm"),
    q = (s) => root.querySelector(s);

  document.head.insertAdjacentHTML(
    "beforeend",
    `<style>
#xm .card-p img{max-height:38vh}
#xm .sc3{justify-content:center}
#xm .row-x .gift{position:absolute;left:calc(100% + 6px);bottom:0}
#xm .sc3 .hint{margin-top:14px}
#xm .wish{white-space:pre-line;font-size:1.1rem;margin-top:10px;padding:10px;border:2px dashed #c8102e66;border-radius:10px}
#xm .modal-x{overflow-y:auto;justify-content:safe center}
#xm .modal-x>*{flex:none}
#xm .gift svg{overflow:visible}
#xm .gift .lid{transition:transform .8s cubic-bezier(.3,1.6,.5,1);transform-origin:12px 62px}
#xm .gift.open{animation:none}
#xm .gift.open .lid{transform:translate(-18px,-62px) rotate(-32deg)}
#xm .gift .light{position:absolute;left:50%;top:40%;width:360px;height:360px;margin:-180px;border-radius:50%;pointer-events:none;opacity:0;z-index:-1;
 background:radial-gradient(#fff 0 8%,#ffe27acc 20%,#ffe27a00 65%),repeating-conic-gradient(#fff3b055 0 8deg,#0000 8deg 22deg);
 -webkit-mask:radial-gradient(#000 30%,#0000 70%);mask:radial-gradient(#000 30%,#0000 70%)}
#xm .gift.open .light{animation:burst 1.4s ease-out forwards}
@keyframes burst{from{opacity:0;transform:scale(.1)}50%{opacity:1}to{opacity:.85;transform:scale(1.3) rotate(40deg)}}
#xm .gift .tip{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);width:7em;padding:5px 8px;border-radius:12px;background:#fff;color:#8e0b20;font-size:.85rem;line-height:1.35;box-shadow:0 4px 12px #0005}
#xm .gift .tip::after{content:"";position:absolute;top:100%;left:50%;margin-left:-6px;border:6px solid #0000;border-top-color:#fff}
#xm .gift.open .tip{display:none}
#xm .sound{position:fixed;right:14px;top:18px;z-index:5}
</style>`,
  );

  /* พื้นหลัง: เปลี่ยนเมื่อพบไฟล์รูปเท่านั้น */
  const ifImage = (src, done) => {
    const i = new Image();
    i.onload = done;
    i.src = src;
  };
  ifImage(MY.bgTree, () => {
    q(".sc3").style.background = `url("${MY.bgTree}") center/cover`;
    q(".woods").style.display = "none";
  });
  ifImage(MY.bgHouse, () => {
    const mail = q(".enter"),
      svg = mail.ownerSVGElement;
    [...svg.children].forEach((el) => {
      if (el !== mail && el.tagName !== "defs") el.style.display = "none";
    });
    mail.insertAdjacentHTML(
      "beforebegin",
      `<image href="${MY.bgHouse}" width="720" height="420" preserveAspectRatio="xMidYMid slice"/>`,
    );
  });

  /* กล่องของขวัญเปิดได้ มีแสง */
  const gift = q(".gift"),
    modal = q(".modal-x");
  gift.querySelector("svg").innerHTML =
    `<path d="M20 55h120v80H20z" fill="#c8102e"/><path d="M68 55h24v80H68z" fill="#ffd36b"/>
    <g class="lid"><path d="M12 36h136v26H12z" fill="#e0243c"/><path d="M68 36h24v26H68z" fill="#ffd36b"/><path d="M80 36C55-4 25 14 45 32zM80 36c25-40 55-22 35-4z" fill="#ffd36b"/></g>`;
  gift.insertAdjacentHTML("beforeend", '<span class="light"></span>');
  q(".card-p").insertAdjacentHTML("beforeend", '<div class="wish"></div>');
  q(".wish").textContent = MY.wish;
  q(".wish").insertAdjacentHTML("beforeend", ' <i class="bi bi-heart-fill" aria-hidden="true"></i>');
  gift.insertAdjacentHTML("beforeend", '<span class="tip" lang="zh-CN"><i class="bi bi-gift-fill" aria-hidden="true"></i> 点击礼物盒打开</span>');
  let wait;
  gift.onclick = () => {
    gift.classList.add("open");
    clearTimeout(wait);
    wait = setTimeout(() => modal.classList.add("on"), 1300);
  };
  const shut = () => {
    clearTimeout(wait);
    modal.classList.remove("on");
    gift.classList.remove("open");
  };
  q(".close-x").onclick = shut;
  q(".go").addEventListener("click", shut);

  /* เพลง: เบราว์เซอร์ให้เริ่มได้หลังผู้ใช้กดครั้งแรก */
  const song = new Audio(MY.music);
  song.loop = true;
  root.insertAdjacentHTML(
    "beforeend",
    '<button type="button" class="btn btn-sm btn-light rounded-pill sound"><i class="bi bi-volume-mute-fill"></i></button>',
  );
  const btn = q(".sound");
  const label = () => (btn.innerHTML = `<i class="bi bi-volume-${song.paused ? "mute" : "up"}-fill"></i>`);
  song.onplay = song.onpause = label;
  const play = () => song.play().catch(() => {});
  btn.onclick = () => (song.paused ? play() : song.pause());
  [q(".start"), q(".skip")].forEach((b) => b.addEventListener("click", play));
})();
