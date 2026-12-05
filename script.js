const cases = {
  river: { label: "River", alt: "River path Gaussian world", caption: "River path · Forest, river, and urban region · Scene seed 42" },
  road: { label: "Road", alt: "Road layout Gaussian world", caption: "Road layout · Forest and urban regions connected by a road · Scene seed 42" },
  wall: { label: "Wall", alt: "Wall layout Gaussian world", caption: "Wall layout · A raised structure across forest and urban regions · Scene seed 42" }
};
const tabs = [...document.querySelectorAll(".case-tab")];
const img = document.getElementById("case-image");
const orbit = document.getElementById("case-orbit");
const caption = document.getElementById("case-caption");
tabs.forEach((tab) => tab.addEventListener("click", () => {
  const key = tab.dataset.case;
  const item = cases[key];
  tabs.forEach((t) => {
    const active = t === tab;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });
  img.src = `assets/worlds/${key}.webp`;
  img.alt = item.alt;
  orbit.dataset.video = `assets/orbits/${key}.mp4`;
  orbit.setAttribute("aria-label", `Play the ${item.label} turntable`);
  const poster = orbit.querySelector("img");
  poster.src = `assets/orbits/${key}.webp`;
  poster.alt = `${item.label} world, oblique view`;
  caption.textContent = item.caption;
}));

const player = document.getElementById("player");
const playerVideo = player.querySelector("video");
const playerImage = player.querySelector("img");
const playerCaption = player.querySelector("figcaption");
function openPlayer(card) {
  const poster = card.querySelector("img");
  const cap = card.closest("figure").querySelector("figcaption");
  playerCaption.textContent = card.id === "case-orbit" ? caption.textContent : (cap ? cap.textContent : "");
  if (card.dataset.video) {
    playerImage.hidden = true;
    playerVideo.hidden = false;
    playerVideo.poster = poster.src;
    playerVideo.src = card.dataset.video;
    player.showModal();
    playerVideo.play().catch(() => {});
  } else {
    playerVideo.hidden = true;
    playerImage.hidden = false;
    playerImage.src = card.dataset.image;
    playerImage.alt = poster.alt;
    player.showModal();
  }
}
function closePlayer() {
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
  if (player.open) player.close();
}
player.addEventListener("click", (e) => { if (e.target === player || e.target.closest(".player-close")) closePlayer(); });
player.addEventListener("close", closePlayer);
document.querySelectorAll(".play-card").forEach((b) => b.addEventListener("click", () => openPlayer(b)));

const mainVideo = document.getElementById("main-video");
let autoPausing = false;
let userPaused = false;
mainVideo.addEventListener("pause", () => { if (!autoPausing) userPaused = true; autoPausing = false; });
mainVideo.addEventListener("play", () => { userPaused = false; });
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) {
    if (!userPaused && mainVideo.paused) mainVideo.play().catch(() => {});
  } else if (!mainVideo.paused) {
    autoPausing = true;
    mainVideo.pause();
  }
}, { threshold: 0.5 }).observe(mainVideo);
