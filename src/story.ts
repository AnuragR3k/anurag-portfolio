const scenes = [...document.querySelectorAll<HTMLElement>(".scene")];
const lines = scenes.map((s) => [...s.querySelectorAll<HTMLElement>(".line")]);
const chapter = document.getElementById("chapter");
const rail = document.querySelector<HTMLElement>(".rail span");

const seen = new Array(scenes.length).fill(-1);
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
let current = -1;

function paint() {
  const vh = innerHeight;
  let next = -1;

  for (let i = 0; i < scenes.length; i++) {
    const r = scenes[i].getBoundingClientRect();

    // 0 when the scene touches the bottom of the viewport, 1 when it leaves the top.
    const p = clamp01((vh - r.top) / (vh + r.height));
    if (Math.abs(p - seen[i]) > 0.002) {
      scenes[i].style.setProperty("--p", p.toFixed(3));
      seen[i] = p;
    }

    const [first, second] = lines[i];
    first?.classList.toggle("on", p > 0.34);
    second?.classList.toggle("on", p > 0.46);

    if (r.top < vh * 0.5 && r.bottom > vh * 0.5) next = i;
  }

  if (next >= 0) current = next;
  if (scrollY < 40) current = -1;

  if (chapter) {
    chapter.textContent = current < 0 ? "00" : String(current + 1).padStart(2, "0");
  }
  if (rail) {
    const max = document.documentElement.scrollHeight - vh;
    rail.style.transform = `scaleY(${max > 0 ? (scrollY / max).toFixed(4) : 0})`;
  }

  requestAnimationFrame(paint);
}

requestAnimationFrame(paint);
