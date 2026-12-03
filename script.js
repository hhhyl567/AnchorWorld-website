const ORBIT_FRAMES = 96;
const ORBIT_START = 12;

class OrbitViewer {
  constructor(el) {
    this.el = el;
    this.img = el.querySelector("img");
    this.frame = ORBIT_START;
    this.cache = new Map();
    this.wanted = false;
    this.setName(el.dataset.orbit);
    el.addEventListener("pointerdown", (e) => this.down(e));
    el.addEventListener("pointermove", (e) => this.move(e));
    el.addEventListener("pointerup", (e) => this.up(e));
    el.addEventListener("pointercancel", (e) => this.up(e));
    el.addEventListener("keydown", (e) => this.key(e));
    new IntersectionObserver((entries, obs) => {
      if (entries.some((x) => x.isIntersecting)) {
        this.wanted = true;
        this.preload();
        obs.disconnect();
      }
    }, { rootMargin: "200px" }).observe(el);
  }

  src(i) {
    return `assets/orbits/${this.name}/${String(i).padStart(3, "0")}.webp`;
  }

  setName(name) {
    this.name = name;
    this.frame = ORBIT_START;
    this.cache = new Map();
    this.img.src = this.src(this.frame);
    if (this.wanted) this.preload();
  }

  preload() {
    for (let k = 0; k < ORBIT_FRAMES; k++) {
      const i = (ORBIT_START + (k % 2 ? -(k + 1) / 2 : k / 2) + ORBIT_FRAMES) % ORBIT_FRAMES;
      if (this.cache.has(i)) continue;
      const im = new Image();
      im.decoding = "async";
      im.src = this.src(i);
      this.cache.set(i, im);
    }
  }

  show(i) {
    this.frame = ((i % ORBIT_FRAMES) + ORBIT_FRAMES) % ORBIT_FRAMES;
    this.img.src = this.src(this.frame);
  }

  down(e) {
    if (e.button !== undefined && e.button !== 0) return;
    this.dragX = e.clientX;
    this.dragFrame = this.frame;
    try { this.el.setPointerCapture(e.pointerId); } catch (_) {}
    this.el.classList.add("dragging", "used");
    if (!this.wanted) {
      this.wanted = true;
      this.preload();
    }
  }

  move(e) {
    if (this.dragX === undefined) return;
    const perFrame = this.el.clientWidth / ORBIT_FRAMES * 1.25;
    this.show(this.dragFrame + Math.round((e.clientX - this.dragX) / perFrame));
  }

  up(e) {
    if (this.dragX === undefined) return;
    this.dragX = undefined;
    this.el.classList.remove("dragging");
    if (this.el.hasPointerCapture(e.pointerId)) this.el.releasePointerCapture(e.pointerId);
  }

  key(e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    this.el.classList.add("used");
    this.show(this.frame + (e.key === "ArrowLeft" ? -2 : 2));
  }
}

const viewers = new Map([...document.querySelectorAll(".orbit-viewer")].map((el) => [el, new OrbitViewer(el)]));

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
  viewers.get(orbit).setName(key);
  orbit.setAttribute("aria-label", `${key[0].toUpperCase()}${key.slice(1)} world. Drag or use the arrow keys to rotate.`);
  caption.textContent = item.caption;
}));
