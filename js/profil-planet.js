/* Profil Planet
   Kiri : "magazine revolver" berisi planet 3D (Three.js) yang berputar mengikuti scroll.
   Kanan: nama objek, sub nama, kotak profil (4 tab), dan daftar planet.
   Bergantung pada: P, ST, L, PROFILE_INFO, atom() dari tata-surya.js */
(() => {
  const N = P.length,
    root = $("#profiles"),
    stage = $("#revStage"),
    cvs = $("#rev3d"),
    svg = $("#revSvg");
  root.style.height = (N - 1) * 90 + 100 + "vh"; // 90vh scroll per planet

  /* ---------- scene 3D ---------- */
  const rr = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true });
  rr.setPixelRatio(Math.min(devicePixelRatio, 2));
  rr.setClearColor(0x000000, 0);
  const sc = new THREE.Scene(),
    cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -3000, 3000);
  cam.position.z = 10;
  sc.add(new THREE.AmbientLight(0x7080b0, 0.75));
  const dl = new THREE.DirectionalLight(0xfff2de, 1.7);
  dl.position.set(-0.7, 0.8, 1);
  sc.add(dl);

  const geo = new THREE.SphereGeometry(1, 56, 40),
    gc = document.createElement("canvas");
  gc.width = gc.height = 128;
  const gx = gc.getContext("2d"),
    gg = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gg.addColorStop(0, "#ffcf6acc");
  gg.addColorStop(1, "#ff8a1f00");
  gx.fillStyle = gg;
  gx.fillRect(0, 0, 128, 128);

  const items = P.map((p, i) => {
    const g = new THREE.Group(),
      tilt = new THREE.Group(),
      m = new THREE.Mesh(geo, p.m.material); // material dipakai ulang dari peta 3D
    tilt.rotation.set(0.38, 0, 0.22);
    m.userData.i = i;
    tilt.add(m);
    if (p.ring) {
      const r = new THREE.Mesh(
        new THREE.RingGeometry(1.35, 2.2, 96),
        new THREE.MeshBasicMaterial({ color: 0xd9c59a, side: THREE.DoubleSide, transparent: true, opacity: 0.75 }),
      );
      r.rotation.x = Math.PI / 2;
      tilt.add(r);
    }
    g.add(tilt);
    if (i === 0) {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      s.scale.set(4.2, 4.2, 1);
      g.add(s);
    }
    sc.add(g);
    return { g, m };
  });

  /* ---------- garis revolver (SVG di belakang planet) ---------- */
  svg.innerHTML =
    '<circle id="rvC1" fill="none" stroke="#6ea8ff" stroke-opacity=".3"/>' +
    '<circle id="rvC2" fill="none" stroke="#9fc0ff" stroke-opacity=".5" stroke-width="7" stroke-dasharray="1 15"/>' +
    '<circle id="rvC3" fill="none" stroke="#ffffff" stroke-opacity=".07"/>' +
    P.map(() => '<circle class="rvS" fill="none" stroke="#6ea8ff"/>').join("");
  const c1 = $("#rvC1"),
    c2 = $("#rvC2"),
    c3 = $("#rvC3"),
    socks = [...svg.querySelectorAll(".rvS")];

  /* ---------- panel kanan ---------- */
  const nameEl = $("#revName"),
    subEl = $("#revSub"),
    cntEl = $("#revCount"),
    tabsEl = $("#revTabs"),
    bodyEl = $("#revBody"),
    boxEl = $(".rv-box"),
    mark = $("#revMark"),
    pct = $("#revPct"),
    TABS = ["Ringkasan", "Struktur", "Data", "⚛ Atom &amp; Materi"];
  let tab = 0;
  tabsEl.innerHTML = TABS.map((t, i) => `<button type="button" class="sm${i ? "" : " on"}" data-t="${i}">${t}</button>`).join("");
  tabsEl.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    tab = +b.dataset.t;
    tabsEl.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    bodyEl.querySelectorAll(".rv-pane").forEach((x, j) => x.classList.toggle("on", j === tab));
  };

  function body(i) {
    const p = P[i],
      f = PROFILE_INFO[i];
    return (
      `<div class="rv-pane"><p>${p.i}</p><div class="rv-fact"><span>TAHUKAH KAMU?</span><p>${f.fact}</p></div><h4>BULAN</h4><div class="mo">${p.mn.length ? p.mn.map((x) => `<span>${x}</span>`).join("") : "<span>Tidak punya bulan</span>"}</div></div>` +
      `<div class="rv-pane"><h3>${f.scienceTitle}</h3><p>${f.science}</p>${f.layers.map(([a, b], k) => `<div class="rv-layer"><span>${String(k + 1).padStart(2, "0")}</span><div><strong>${a}</strong><small>${b}</small></div></div>`).join("")}</div>` +
      `<div class="rv-pane"><div class="rv-kv">${ST[i].map((v, j) => (v === "—" ? "" : `<div><b>${L[j]}</b>${v}</div>`)).join("")}</div></div>` +
      `<div class="rv-pane"><h4>KOMPOSISI UTAMA</h4>${p.k.map(([l, v]) => `<div class="bar"><b style="width:${v}%"></b><span>${l}</span><em>${v}%</em></div>`).join("")}<h4>ATOM KUNCI: ${p.a[1].toUpperCase()} (${p.a[0]})</h4>${atom(p.a[2])}</div>`
    );
  }
  function swap(k) {
    subEl.textContent = PROFILE_INFO[k].type;
    cntEl.textContent = `${String(k + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
    bodyEl.innerHTML = body(k);
    bodyEl.querySelectorAll(".rv-pane").forEach((x, j) => x.classList.toggle("on", j === tab));
    [subEl, boxEl].forEach((e) => {
      e.classList.remove("sw");
      void e.offsetWidth;
      e.classList.add("sw");
    });
  }


  /* ---------- judul planet: huruf miring per huruf mengikuti scroll ----------
     Huruf nama lama lepas satu per satu dari ujung kanan, turun ke rel di tepi kanan.
     Huruf nama baru naik dari rel (miring 90°), berputar, lalu tegak di tempatnya. */
  const nA = $("#revNA"),
    nB = $("#revNB"),
    mA = [],
    mB = [],
    ez = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  let nk = -1,
    railX = 0,
    fsz = 48;
  const letters = (layer, text) => (layer.innerHTML = [...text].map((c) => `<i>${c}</i>`).join(""));
  function meas() {
    if (nk < 0) return;
    fsz = parseFloat(getComputedStyle(nameEl).fontSize) || 48;
    const pr_ = $(".rv-panel").getBoundingClientRect(),
      sr = stage.getBoundingClientRect(),
      lr = nA.getBoundingClientRect();
    railX = Math.min(pr_.right + 24, sr.right - fsz * 0.7) - lr.left;
    [[nA, mA], [nB, mB]].forEach(([ly, m]) => {
      m.length = 0;
      ly.querySelectorAll("i").forEach((el) => m.push({ el, cx: el.offsetLeft + el.offsetWidth / 2 }));
    });
  }
  function setNames(k) {
    nk = k;
    letters(nA, P[k].n);
    letters(nB, P[Math.min(k + 1, N - 1)].n);
    meas();
  }
  /* p: 0 = di rel (tak terlihat), 1 = tegak di tempatnya */
  function place(m, j, p) {
    const dx0 = railX - m.cx,
      dy0 = fsz * 1.5 + j * fsz * 0.8,
      a = ez(cl(p / 0.65)),
      b = ez(cl((p - 0.5) / 0.5)),
      r = ez(cl((p - 0.35) / 0.65));
    m.el.style.opacity = cl(p * 3).toFixed(3);
    m.el.style.transform = `translate(${(dx0 * (1 - b)).toFixed(1)}px,${(dy0 * (1 - a)).toFixed(1)}px) rotate(${(90 * (1 - r)).toFixed(1)}deg) skewX(${(-22 * (1 - b)).toFixed(1)}deg)`;
  }
  /* huruf lama lepas pada f 0.12-0.5, huruf baru datang pada f 0.42-0.8; di luar itu judul utuh */
  function nameFrame(c) {
    const k = Math.min(Math.floor(c), N - 1),
      f = k >= N - 1 ? 0 : c - k;
    if (k !== nk) setNames(k);
    const w = 0.2;
    mA.forEach((m, i) => {
      const j = mA.length - 1 - i,
        d = 0.18 / Math.max(mA.length - 1, 1);
      place(m, j, 1 - cl((f - 0.12 - j * d) / w));
    });
    mB.forEach((m, i) => {
      const j = mB.length - 1 - i,
        d = 0.18 / Math.max(mB.length - 1, 1);
      place(m, j, cl((f - 0.42 - j * d) / w));
    });
  }
  if (document.fonts) document.fonts.ready.then(meas);
  addEventListener("load", meas);

  /* lompat ke planet tertentu (dipakai daftar planet, tabel, dan klik planet) */
  window.goProfile = (i) => {
    const top = scrollY + root.getBoundingClientRect().top;
    scrollTo({ top: top + (i / (N - 1)) * (root.offsetHeight - innerHeight) + 1, behavior: "smooth" });
  };

  /* ---------- klik planet di revolver ---------- */
  const rc = new THREE.Raycaster(),
    down = { x: 0, y: 0 };
  cvs.addEventListener("pointerdown", (e) => ((down.x = e.clientX), (down.y = e.clientY)));
  cvs.addEventListener("pointerup", (e) => {
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
    const b = cvs.getBoundingClientRect();
    rc.setFromCamera({ x: ((e.clientX - b.left) / b.width) * 2 - 1, y: -((e.clientY - b.top) / b.height) * 2 + 1 }, cam);
    const h = rc.intersectObjects(items.filter((t) => t.g.visible).map((t) => t.m))[0];
    if (h) goProfile(h.object.userData.i);
  });

  /* ---------- ukuran & animasi ---------- */
  let W = 0,
    H = 0,
    cur = 0,
    act = -1,
    onScreen = false;
  new IntersectionObserver((e) => (onScreen = e[0].isIntersecting)).observe(root);
  function size() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    if (!W || !H) return;
    rr.setSize(W, H, false);
    cam.left = -W / 2;
    cam.right = W / 2;
    cam.top = H / 2;
    cam.bottom = -H / 2;
    cam.updateProjectionMatrix();
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    meas();
  }
  new ResizeObserver(size).observe(stage);
  size();

  const STEP = (70 * Math.PI) / 180; // sudut antar-peluru pada silinder
  function frame() {
    requestAnimationFrame(frame);
    if (!onScreen || !W) return;
    const b = root.getBoundingClientRect(),
      prog = cl(-b.top / Math.max(b.height - innerHeight, 1)),
      target = prog * (N - 1);
    cur += (target - cur) * 0.1; // gerakan halus mengikuti scroll
    if (Math.abs(target - cur) < 0.001) cur = target;
    nameFrame(cur);

    /* tata letak: planet fokus besar di kiri (desktop) atau atas (mobile) */
    const mob = W < 800,
      R0 = mob ? Math.min(H * 0.15, W * 0.27) : Math.min(H * 0.25, W * 0.17),
      Rc = R0 * 1.5,
      fx = mob ? W / 2 : R0 * 1.25,
      fy = mob ? H * 0.25 : H * 0.53,
      ph = mob ? Math.PI / 2 : 0,
      cx = mob ? fx : fx - Rc,
      cy = mob ? fy - Rc : fy;
    [
      [c1, Rc],
      [c2, Rc + R0 * 1.3],
      [c3, Rc - R0 * 1.25],
    ].forEach(([c, r]) => {
      c.setAttribute("cx", cx);
      c.setAttribute("cy", cy);
      c.setAttribute("r", r);
    });
    c2.setAttribute("transform", `rotate(${(cur * 70).toFixed(2)} ${cx} ${cy})`);

    items.forEach((it, i) => {
      const o = i - cur,
        a = Math.abs(o),
        th = ph + o * STEP,
        x = cx + Rc * Math.cos(th),
        y = cy + Rc * Math.sin(th),
        s = a < 1 ? 1 - 0.45 * a : Math.max(0.12, 0.55 - (a - 1) * 0.3),
        al = a < 1 ? 1 - 0.3 * a : Math.max(0, 0.7 - (a - 1) * 0.9);
      it.g.visible = al > 0.01;
      it.g.position.set(x - W / 2, H / 2 - y, -a * 700);
      it.g.scale.setScalar(R0 * s);
      it.m.rotation.y += a < 0.5 ? 0.006 : 0.002;
      const k = socks[i];
      k.setAttribute("cx", x);
      k.setAttribute("cy", y);
      k.setAttribute("r", R0 * s * 1.2);
      k.setAttribute("stroke-opacity", (al * 0.45).toFixed(2));
    });
    rr.render(sc, cam);

    const k = Math.round(cur);
    if (k !== act) {
      act = k;
      swap(k);
    }
    mark.style.top = prog * 100 + "%";
    pct.textContent = String(Math.round(prog * 100)).padStart(3, "0") + "%";
  }
  swap(0);
  act = 0;
  requestAnimationFrame(frame);
})();
