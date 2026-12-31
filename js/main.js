const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || "", textContent: text || "" });
const calm = matchMedia("(prefers-reduced-motion: reduce)");

/* PLACEHOLDERS: the label shows until the image file exists */
function photo(p, ratio) {
  const f = el("span", "ph");
  f.style.aspectRatio = ratio;
  f.append(el("span", "", "Replace: " + p.src));
  const i = Object.assign(el("img"), { alt: p.alt, loading: "lazy" });
  i.onerror = () => { i.remove(); f.setAttribute("role", "img"); f.setAttribute("aria-label", p.alt); };
  i.src = p.src;
  f.append(i);
  return f;
}

/* CHAPTER NAVIGATION */
const chapters = [...document.querySelectorAll(".chapter")];
let now = 0, reached = 0;
const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("seen"); reveal.unobserve(e.target); }
}));
function go(n) {
  now = Math.max(0, Math.min(n, chapters.length - 1));
  reached = Math.max(reached, now);
  chapters.forEach((c, i) => c.classList.toggle("active", i === now));
  $("#nav").hidden = now === 0;
  $("#label").textContent = `${chapters[now].dataset.title}, ${now + 1} of 7`;
  [...$("#dots").children].forEach((d, i) => { d.disabled = i > reached; d.setAttribute("aria-current", i === now); });
  $("#prev").disabled = now === 0;
  $("#next").disabled = now === 6;
  scrollTo(0, 0);
  const h = chapters[now].querySelector("h1,h2");
  h.tabIndex = -1; h.focus({ preventScroll: true });
}
chapters.forEach((c, i) => {
  const d = el("button");
  d.setAttribute("aria-label", "Go to " + c.dataset.title);
  d.onclick = () => go(i);
  $("#dots").append(d);
});
$("#prev").onclick = () => go(now - 1);
$("#next").onclick = () => go(now + 1);

/* ENVELOPES */
let opening = false;
$("#openFirst").onclick = (e) => {
  if (opening) return;
  opening = true;
  const b = e.currentTarget;
  b.classList.add("open");
  setTimeout(() => { go(1); b.classList.remove("open"); opening = false; }, 1300);
};
$("#openLetter").onclick = (e) => {
  const b = e.currentTarget;
  b.classList.add("open");
  b.setAttribute("aria-expanded", "true");
  setTimeout(() => { $("#letter").hidden = false; $("#letter").scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 900);
};

/* MEMORY CARD + LIGHTBOX (shared dialog) */
const box = $("#box");
let set = [], at = 0, ratio = "4/3";
function show(i) {
  at = (i + set.length) % set.length;
  const m = set[at];
  $("#boxBody").replaceChildren(photo(m, ratio), el("h3", "", m.title || m.caption), ...(m.date ? [el("p", "date", m.date), el("p", "", m.text)] : []));
}
function open(list, i, r) { set = list; ratio = r; show(i); box.showModal(); }
$("#boxPrev").onclick = () => show(at - 1);
$("#boxNext").onclick = () => show(at + 1);
$("#boxClose").onclick = () => box.close();
box.onclick = (e) => { if (e.target === box) box.close(); };
box.onkeydown = (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); };

/* BUILD CONTENT */
$("#greeting").textContent = CONTENT.greeting;
CONTENT.memories.forEach((m, i) => {
  const li = el("li", "rise"), b = el("button", "memory");
  li.style.setProperty("--delay", `${i * 140}ms`);
  b.append(photo(m, "4/3"), el("span", "date", m.date), el("strong", "", m.title));
  b.onclick = () => open(CONTENT.memories, i, "4/3");
  li.append(b); $("#timeline").append(li);
});
CONTENT.reasons.forEach((r, i) => {
  const b = el("button", "note rise"), inner = el("span", "flip");
  b.style.setProperty("--delay", `${i * 85}ms`);
  const front = el("span", "front", String(i + 1)), back = el("span", "back", r);
  back.setAttribute("aria-hidden", "true");
  inner.append(front, back); b.append(inner);
  b.onclick = () => { const on = b.classList.toggle("on"); back.setAttribute("aria-hidden", !on); front.setAttribute("aria-hidden", on); };
  $("#notes").append(b);
});
CONTENT.photos.forEach((p, i) => {
  const b = el("button", "polaroid rise");
  b.style.setProperty("--delay", `${i * 100}ms`);
  b.style.setProperty("--tilt", [-3, 2, -1, 3, -2][i % 5] + "deg");
  b.append(photo(p, "4/5"), el("span", "", p.caption));
  b.onclick = () => open(CONTENT.photos, i, "4/5");
  $("#gallery").append(b);
});
CONTENT.letter.forEach(t => $("#letter").append(el("p", "", t)));
$("#letter").append(el("p", "heart", "♡"));

/* WISH STARS: positions are % of the sky, joined as a constellation */
const spots = [[10,70],[20,30],[34,55],[44,15],[55,45],[66,75],[72,25],[85,50],[92,15]];
$("#sky").innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${spots.join(" ")}"/></svg>`;
const found = new Set();
CONTENT.wishes.forEach((w, i) => {
  const b = el("button", "star", "✦"), [x, y] = spots[i % spots.length];
  b.style.cssText = `left:${x}%;top:${y}%;animation-delay:${-i * .7}s`;
  b.setAttribute("aria-label", "Open wish " + (i + 1));
  b.onclick = () => {
    found.add(i); b.classList.add("lit");
    $("#wish").textContent = w + (found.size === CONTENT.wishes.length ? ". " + CONTENT.afterWishes : "");
  };
  $("#sky").append(b);
});

/* FINALE */
$("#final").append(photo(CONTENT.finalPhoto, "3/2"));
CONTENT.closing.forEach((t, i) => {
  const p = el("p", "rise", t);
  p.style.setProperty("--delay", `${i * 150}ms`);
  $("#closing").append(p);
});
for (let i = 0; i < 28; i++) {
  const s = el("i");
  s.style.cssText = `left:${Math.random() * 100}%;animation-duration:${10 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
  $("#snow").append(s);
}
$("#replay").onclick = () => {
  document.querySelectorAll(".on,.lit,.open,.seen").forEach(n => n.classList.remove("on", "lit", "open", "seen"));
  document.querySelectorAll(".rise").forEach(n => reveal.observe(n));
  $("#letter").hidden = true; $("#openLetter").setAttribute("aria-expanded", "false");
  $("#wish").textContent = ""; found.clear(); reached = 0; go(0);
};
document.querySelectorAll(".rise").forEach(n => reveal.observe(n));

/* MUSIC: starts only when tapped */
const audio = $("#audio"), music = $("#music");
audio.volume = .3;
const sync = () => { music.textContent = audio.paused ? "Play music" : "Pause music"; music.setAttribute("aria-pressed", !audio.paused); };
audio.onplay = audio.onpause = sync;
music.onclick = () => audio.paused ? audio.play().catch(() => music.textContent = "Add background.mp3") : audio.pause();
