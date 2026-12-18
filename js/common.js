/* Fungsi bersama: helper, latar bintang, progres scroll, animasi muncul */

const $ = (s) => document.querySelector(s),
  cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const dt = (t, x, i = 0, kind = "structure") => {
  const n = String(i + 1).padStart(2, "0"),
    origin = kind === "origin";
  return `<details class="dt ${kind}"><summary><span class="dt-count">${n}</span><span class="dt-heading"><small>${origin ? "JEJAK UNSUR" : "KELUARGA PLANET"}</small><strong>${t}</strong></span><span class="dt-art" aria-hidden="true"><i></i><i></i><i></i></span><span class="dt-toggle" aria-hidden="true">+</span></summary><div class="dt-content"><p>${x}</p><span class="dt-note">${origin ? "TAHAP" : "ZONA"} ${n} · ${origin ? "ASAL UNSUR" : "SISTEM PLANET"}</span></div></details>`;
};

function mountKnowledgeCheck(selector, config) {
  const root = document.querySelector(selector);
  if (!root) throw new Error(`Knowledge check container not found: ${selector}`);
  if (!config || !Array.isArray(config.questions) || !config.questions.length)
    throw new Error("Knowledge check requires at least one question.");

  const header = document.createElement("div");
  header.className = "concept-heading";
  const kicker = document.createElement("span");
  kicker.className = "concept-index";
  kicker.textContent = config.kicker;
  const title = document.createElement("h3");
  title.textContent = config.title;
  const intro = document.createElement("p");
  intro.textContent = config.intro;
  header.append(kicker, title, intro);

  const card = document.createElement("div");
  card.className = "quiz-card";
  const progressRow = document.createElement("div");
  progressRow.className = "quiz-progress";
  const progressLabel = document.createElement("span");
  const progressBar = document.createElement("div");
  progressBar.className = "quiz-progress-bar";
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-valuemin", "0");
  progressBar.setAttribute("aria-valuemax", String(config.questions.length));
  const progressFill = document.createElement("i");
  progressBar.append(progressFill);
  progressRow.append(progressLabel, progressBar);

  const questionTitle = document.createElement("h4");
  questionTitle.className = "quiz-question";
  questionTitle.tabIndex = -1;
  const options = document.createElement("div");
  options.className = "quiz-options";
  options.setAttribute("role", "group");
  options.setAttribute("aria-label", "Pilihan jawaban");
  const feedback = document.createElement("p");
  feedback.className = "quiz-feedback";
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  feedback.hidden = true;
  const next = document.createElement("button");
  next.className = "sm quiz-next";
  next.type = "button";
  next.hidden = true;

  const result = document.createElement("div");
  result.className = "quiz-result";
  result.hidden = true;
  const resultScore = document.createElement("strong");
  resultScore.className = "quiz-result-score";
  const resultCopy = document.createElement("p");
  const resultBadge = document.createElement("span");
  resultBadge.className = "quiz-badge";
  const retry = document.createElement("button");
  retry.className = "sm";
  retry.type = "button";
  retry.textContent = "Coba lagi";
  result.append(resultScore, resultCopy, resultBadge, retry);
  card.append(progressRow, questionTitle, options, feedback, next, result);
  root.classList.add("learning-check");
  root.replaceChildren(header, card);

  let questionIndex = 0;
  let score = 0;
  let answered = false;

  function setProgress(value) {
    progressBar.setAttribute("aria-valuenow", String(value));
    progressFill.style.width = `${(value / config.questions.length) * 100}%`;
  }

  function renderQuestion(moveFocus = false) {
    const question = config.questions[questionIndex];
    answered = false;
    progressLabel.textContent = `Pertanyaan ${questionIndex + 1} dari ${config.questions.length}`;
    setProgress(questionIndex);
    questionTitle.textContent = question.prompt;
    questionTitle.hidden = false;
    options.hidden = false;
    options.replaceChildren();
    feedback.hidden = true;
    feedback.textContent = "";
    next.hidden = true;
    result.hidden = true;
    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.type = "button";
      button.textContent = option;
      button.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const correct = index === question.answer;
        if (correct) score++;
        options.querySelectorAll("button").forEach((choice, choiceIndex) => {
          choice.disabled = true;
          if (choiceIndex === question.answer) choice.classList.add("is-correct");
          else if (choiceIndex === index) choice.classList.add("is-incorrect");
        });
        feedback.className = `quiz-feedback ${correct ? "is-correct" : "is-incorrect"}`;
        feedback.textContent = `${correct ? "Tepat!" : "Belum tepat."} ${question.explanation}`;
        feedback.hidden = false;
        next.textContent =
          questionIndex === config.questions.length - 1
            ? "Lihat hasil"
            : "Pertanyaan berikutnya";
        next.hidden = false;
        setProgress(questionIndex + 1);
      });
      options.append(button);
    });
    if (moveFocus) questionTitle.focus();
  }

  function showResult() {
    progressLabel.textContent = "Tantangan selesai";
    setProgress(config.questions.length);
    questionTitle.hidden = true;
    options.hidden = true;
    feedback.hidden = true;
    next.hidden = true;
    result.hidden = false;
    resultScore.textContent = `${score} / ${config.questions.length}`;
    resultCopy.textContent =
      score === config.questions.length
        ? `Semua jawaban tepat. ${config.takeaway}`
        : `Kamu sudah menyelesaikan tantangan. ${config.takeaway}`;
    resultBadge.textContent =
      score === config.questions.length
        ? `Lencana diraih · ${config.badge}`
        : `Lencana ${config.badge} menunggu jawaban sempurna`;
    retry.focus();
  }

  next.addEventListener("click", () => {
    if (!answered) return;
    if (questionIndex + 1 < config.questions.length) {
      questionIndex++;
      renderQuestion(true);
    } else {
      showResult();
    }
  });
  retry.addEventListener("click", () => {
    questionIndex = 0;
    score = 0;
    renderQuestion(true);
  });
  renderQuestion();
}

const nav = $("nav"),
  navLinks = $("#lk");
if (nav && navLinks) {
  const brand = nav.querySelector("b"),
    brandGroup = document.createElement("div"),
    toggle = document.createElement("button");
  brandGroup.className = "nav-brand";
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Buka menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "site-menu");
  toggle.innerHTML = "<span></span><span></span><span></span>";
  nav.insertBefore(brandGroup, brand);
  brandGroup.append(toggle, brand);

  const backdrop = document.createElement("div"),
    drawer = document.createElement("aside"),
    close = document.createElement("button"),
    heading = document.createElement("div"),
    list = document.createElement("div");
  backdrop.className = "menu-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  drawer.className = "site-menu";
  drawer.id = "site-menu";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-label", "Navigasi situs");
  drawer.setAttribute("aria-hidden", "true");
  drawer.inert = true;
  heading.className = "site-menu-heading";
  heading.innerHTML = "<span>JELAJAHI</span><strong>Antariksa</strong>";
  close.className = "site-menu-close";
  close.type = "button";
  close.setAttribute("aria-label", "Tutup menu");
  close.textContent = "×";
  list.className = "site-menu-links";
  const menuIcons = [
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.5" ry="8.5"/><path d="M3.5 12h17"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 10.5 13.5 7l3 7-9.5 3.5zM16.5 7l2-2 3.5 9-2 1M9 17l-1 4m5-5 4 5m-8-2h8"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 12h4l2-7 4 14 2-7h4"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12 3 15 10l-3 11-3-11 3-7ZM9 10l-6 3 6 1m6-4 6 3-6 1m-3-4v7"/></svg>',
  ];
  navLinks.querySelectorAll("a").forEach((link, index) => {
    const item = link.cloneNode(true);
    item.style.setProperty("--menu-index", index);
    if (item.classList.contains("on"))
      item.setAttribute("aria-current", "page");
    const icon = document.createElement("span");
    icon.className = "site-menu-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = menuIcons[index % menuIcons.length];
    item.prepend(icon);
    list.append(item);
  });
  drawer.append(heading, close, list);
  document.body.append(backdrop, drawer);

  let menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menu terbuka" : "Buka menu");
    backdrop.classList.toggle("on", open);
    drawer.classList.toggle("on", open);
    backdrop.setAttribute("aria-hidden", String(!open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.inert = !open;
    document.body.classList.toggle("menu-open", open);
    if (open) close.focus();
    else toggle.focus();
  }
  toggle.addEventListener("pointerdown", (event) => event.preventDefault());
  close.addEventListener("pointerdown", (event) => event.preventDefault());
  toggle.addEventListener("click", () => setMenu(!menuOpen));
  close.addEventListener("click", () => setMenu(false));
  backdrop.addEventListener("click", () => setMenu(false));
  list.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenu(false);
      return;
    }
    if (event.key !== "Tab" || !menuOpen) return;
    const focusable = Array.from(drawer.querySelectorAll("button,a[href]")),
      first = focusable[0],
      last = focusable[focusable.length - 1];
    if (
      event.shiftKey &&
      (document.activeElement === first ||
        !drawer.contains(document.activeElement))
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (document.activeElement === last ||
        !drawer.contains(document.activeElement))
    ) {
      event.preventDefault();
      first.focus();
    }
  });
}
/* ---------- starfield ---------- */
const sf = $("#sf"),
  g = sf.getContext("2d");
let W,
  H,
  st = [],
  mx = 0,
  my = 0;
function rsz() {
  W = sf.width = innerWidth;
  H = sf.height = innerHeight;
  st = Array.from({ length: 170 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    z: Math.random() * 2 + 0.4,
    t: Math.random() * 6,
  }));
}
rsz();
addEventListener("pointermove", (e) => {
  mx = e.clientX / W - 0.5;
  my = e.clientY / H - 0.5;
});
(function f(t) {
  g.clearRect(0, 0, W, H);
  st.forEach((s) => {
    const y = (((s.y - scrollY * s.z * 0.18 + my * 24 * s.z) % H) + H) % H;
    g.globalAlpha = 0.4 + 0.4 * Math.sin(t / 700 + s.t);
    g.fillStyle = "#cfe0ff";
    g.fillRect(s.x + mx * 34 * s.z, y, s.z, s.z);
  });
  requestAnimationFrame(f);
})(0);
addEventListener("resize", rsz);
/* helper progres scroll: 0..1 untuk elemen setinggi lebih dari layar */
const pr = (el) => {
  const r = el.getBoundingClientRect();
  return cl(-r.top / (r.height - innerHeight));
};
function prog() {
  $("#pg").style.width =
    (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100 +
    "%";
}
addEventListener("scroll", prog, { passive: true });
prog();
/* animasi muncul saat di-scroll */
const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("on")),
  { threshold: 0.12 },
);
document.querySelectorAll(".rv").forEach((e) => io.observe(e));
