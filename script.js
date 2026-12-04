const orbitVideos = [...document.querySelectorAll(".orbit-video")];
const onScreen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) e.target.play().catch(() => {});
  else e.target.pause();
}), { rootMargin: "100px" });
orbitVideos.forEach((v) => onScreen.observe(v));

const cases = {
  river: { src: "assets/river-world.png", alt: "River path Gaussian world", caption: "River path · Forest, river, and urban region · Scene seed 42" },
  road: { src: "assets/road-world.png", alt: "Road layout Gaussian world", caption: "Road layout · Forest and urban regions connected by a road · Scene seed 42" },
  wall: { src: "assets/wall-world.png", alt: "Wall layout Gaussian world", caption: "Wall layout · A raised structure across forest and urban regions · Scene seed 42" }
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
  img.src = item.src;
  img.alt = item.alt;
  orbit.poster = `assets/orbits/${key}.jpg`;
  orbit.src = `assets/orbits/${key}.mp4`;
  orbit.play().catch(() => {});
  orbit.setAttribute("aria-label", `${key[0].toUpperCase()}${key.slice(1)} world rotating through 360°`);
  caption.textContent = item.caption;
}));

const player = document.getElementById("player");
const playerVideo = player.querySelector("video");
const playerCaption = player.querySelector("figcaption");
function openPlayer(src, poster, text) {
  playerVideo.poster = poster;
  playerVideo.src = src;
  playerCaption.textContent = text;
  player.showModal();
  playerVideo.play().catch(() => {});
}
function closePlayer() {
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
  if (player.open) player.close();
}
player.addEventListener("click", (e) => { if (e.target === player || e.target.closest(".player-close")) closePlayer(); });
player.addEventListener("close", closePlayer);
document.querySelectorAll(".play-card").forEach((b) => b.addEventListener("click", () => {
  openPlayer(b.dataset.video, b.querySelector("img").src, b.closest("figure").querySelector("figcaption").textContent);
}));
orbitVideos.forEach((v) => {
  v.title = "Click to enlarge";
  v.addEventListener("click", () => {
    const cap = v.closest("figure").querySelector("figcaption");
    openPlayer(v.currentSrc || v.src, v.poster, cap ? cap.textContent : "");
  });
});
