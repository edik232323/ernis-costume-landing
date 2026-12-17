(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const SHOP = window.SHOP;
  const SUITS = window.SUITS || [];
  const root = document.documentElement;

  const waLink = (text) =>
    `https://wa.me/${SHOP.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  $$("[data-wa]").forEach((a) => {
    a.href = waLink("Здравствуйте! Хочу узнать про костюмы.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Заставка: пиджак расходится, рубашка поднимается ---------- */
  const loader = $("#loader");
  let opened = false;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    loader.classList.add("is-done");
    root.classList.remove("is-loading");
    document.dispatchEvent(new Event("loader:done"));
  };
  const openSuit = (fast) => {
    if (opened) return;
    opened = true;
    loader.classList.add("is-jacket");
    setTimeout(() => loader.classList.add("is-shirt"), fast ? 300 : 950);
    setTimeout(finish, fast ? 1500 : 2200);
  };
  if (reduceMotion) {
    finish();
  } else {
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 700))]).then(() =>
      setTimeout(() => openSuit(false), 1150)
    );
    loader.addEventListener("click", () => openSuit(true));
    addEventListener("keydown", (e) => { if (!finished && (e.key === "Escape" || e.key === "Enter")) openSuit(true); });
    setTimeout(finish, 7000); // страховка
  }

  /* ---------- Вешалка с костюмами ---------- */
  const track = $("#rackTrack");
  const hookSVG = `
    <svg class="garment__hook" viewBox="0 0 44 62" aria-hidden="true">
      <path d="M22 62V40c0-9 11-11 11-23 0-9-6-14-12-14-8 0-12 6-12 12" fill="none" stroke="#9c7b4b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M22 60V40c0-9 11-11 11-23 0-9-6-14-12-14" fill="none" stroke="#e2c99c" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
    </svg>`;
  const hangerSVG = (i) => `
    <svg class="garment__hanger" viewBox="0 0 280 34" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wood${i}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6b4a2e"/><stop offset=".5" stop-color="#3e2a19"/><stop offset="1" stop-color="#24170d"/>
        </linearGradient>
      </defs>
      <path d="M4 31 Q140 -8 276 31 L272 34 Q140 2 8 34 Z" fill="url(#wood${i})"/>
      <rect x="132" y="2" width="16" height="9" rx="2" fill="#9c7b4b"/>
    </svg>`;

  SUITS.forEach((s, i) => {
    const li = document.createElement("li");
    li.className = "rack-item";
    li.style.setProperty("--k", (0.82 + ((i * 37) % 36) / 100).toFixed(2));
    const ask = waLink(`Здравствуйте! Интересует костюм «${s.name}». Сколько стоит и есть ли мой размер?`);
    li.innerHTML = `
      <div class="garment" tabindex="0" aria-label="${esc(s.name)}">
        ${hookSVG}
        <div class="garment__body">
          ${hangerSVG(i)}
          <div class="garment__frame">
            <img src="${esc(s.photo)}" alt="${esc(s.name)}" loading="lazy" draggable="false" style="object-position:${esc(s.position || "50% 40%")}">
            <div class="garment__info">
              <p class="garment__name">${esc(s.name)}</p>
              <p class="garment__occasion">${esc(s.occasion)}</p>
              <ul class="garment__details">${s.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
              <div class="garment__actions">
                <a class="btn btn--light" href="#booking" data-pick="${esc(s.id)}">Примерить</a>
                <a class="btn btn--ghost" href="${ask}" target="_blank" rel="noopener">Узнать цену</a>
              </div>
            </div>
          </div>
        </div>
        <p class="garment__label">${esc(s.name)}</p>
      </div>`;
    track.appendChild(li);
  });

  const items = $$(".rack-item", track);
  let userTouched = false;
  const setFacing = (item) => {
    items.forEach((it) => it.classList.toggle("is-facing", it === item));
  };

  // Касание на телефоне: нажали, костюм повернулся; нажали снова, отвернулся
  track.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const item = e.target.closest(".rack-item");
    if (!item) return;
    userTouched = true;
    if (canHover) return; // мышью костюм поворачивается при наведении
    setFacing(item.classList.contains("is-facing") ? null : item);
  });
  track.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const g = e.target.closest(".garment");
    if (!g || e.target !== g) return;
    e.preventDefault();
    const item = g.parentElement;
    setFacing(item.classList.contains("is-facing") ? null : item);
  });
  track.addEventListener("focusout", (e) => {
    const item = e.target.closest(".rack-item");
    if (item && !item.contains(e.relatedTarget)) item.classList.remove("is-facing");
  });
  track.addEventListener("mouseover", () => { userTouched = true; }, { once: true });

  // «Примерить» подставляет костюм в форму записи
  const suitSelect = $("#bSuit");
  SUITS.forEach((s) => suitSelect.add(new Option(s.name, s.name)));
  track.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-pick]");
    if (!pick) return;
    const s = SUITS.find((x) => x.id === pick.dataset.pick);
    if (s) suitSelect.value = s.name;
  });

  // Перетаскивание мышью
  let drag = null;
  let suppressClick = false;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a, button")) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      track.classList.add("is-dragging");
    }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  addEventListener("pointerup", () => {
    if (!drag) return;
    if (drag.moved) {
      suppressClick = true;
      setTimeout(() => (suppressClick = false), 0);
    }
    drag = null;
    track.classList.remove("is-dragging");
  });
  track.addEventListener("click", (e) => {
    if (suppressClick) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  // Колесо мыши листает вешалку вбок, пока есть куда листать
  let wheelTimer;
  track.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = track.scrollWidth - track.clientWidth;
    if ((e.deltaY < 0 && track.scrollLeft <= 0) || (e.deltaY > 0 && track.scrollLeft >= max - 1)) return;
    e.preventDefault();
    track.classList.add("is-dragging");
    track.scrollLeft = Math.max(0, Math.min(max, track.scrollLeft + e.deltaY));
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => track.classList.remove("is-dragging"), 180);
  }, { passive: false });

  // Стрелки и полоса прогресса
  const prevBtn = $("#rackPrev");
  const nextBtn = $("#rackNext");
  const progress = $("#rackProgress");
  const step = () => (items[0] ? items[0].offsetWidth * 2 : 300);
  prevBtn.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
  nextBtn.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
  const updateUI = () => {
    const max = track.scrollWidth - track.clientWidth;
    const p = max > 0 ? track.scrollLeft / max : 0;
    progress.style.transform = `scaleX(${(0.08 + 0.92 * p).toFixed(3)})`;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= max - 2;
  };
  track.addEventListener("scroll", updateUI, { passive: true });
  addEventListener("resize", updateUI);
  updateUI();

  // Костюмы качаются на вешалке от скорости прокрутки (пружина)
  if (!reduceMotion) {
    let last = track.scrollLeft, vel = 0, ang = 0, angV = 0, running = false;
    const tick = () => {
      const sl = track.scrollLeft;
      const v = sl - last;
      last = sl;
      vel = vel * 0.75 + v * 0.25;
      const target = Math.max(-10, Math.min(10, -vel * 0.55));
      angV += (target - ang) * 0.07 - angV * 0.1;
      ang += angV;
      track.style.setProperty("--sway", ang.toFixed(2) + "deg");
      if (Math.abs(ang) < 0.02 && Math.abs(angV) < 0.02 && Math.abs(v) < 0.1) {
        track.style.setProperty("--sway", "0deg");
        running = false;
        return;
      }
      requestAnimationFrame(tick);
    };
    track.addEventListener("scroll", () => {
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
  }

  // Подсказка: когда вешалка впервые на экране, первый костюм поворачивается и обратно
  if ("IntersectionObserver" in window && !reduceMotion && items[0]) {
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || !finished) return;
      io.disconnect();
      setTimeout(() => {
        if (userTouched) return;
        items[0].classList.add("is-facing");
        setTimeout(() => { if (!userTouched) items[0].classList.remove("is-facing"); }, 1800);
      }, 400);
    }, { threshold: 0.45 });
    const observe = () => io.observe(track);
    if (finished) observe(); else document.addEventListener("loader:done", observe, { once: true });
  }

  /* ---------- Размер ---------- */
  const chest = $("#chest");
  const height = $("#height");
  const sizeValue = $("#sizeValue");
  const sizeText = $("#sizeText");
  const sizeBox = $("#sizeResult");
  const bSize = $("#bSize");
  let autoSize = "";
  const heightGroups = [
    [1, 158, 164], [2, 164, 170], [3, 170, 176], [4, 176, 182], [5, 182, 188], [6, 188, 194]
  ];
  const calcSize = () => {
    const c = parseFloat(chest.value);
    const h = parseFloat(height.value);
    if (!c || c < 80 || c > 150) {
      sizeBox.classList.add("is-empty");
      sizeValue.textContent = "50";
      sizeText.textContent = c ? "Проверьте обхват груди: обычно это от 80 до 150 см." : "Введите обхват груди и рост, и здесь появится ваш размер.";
      return;
    }
    sizeBox.classList.remove("is-empty");
    const size = Math.round(c / 4) * 2;
    sizeValue.textContent = size;
    let text = `Размер ${size}`;
    let short = `${size}`;
    if (h >= 140 && h <= 215) {
      const g = heightGroups.find(([, lo, hi]) => h >= lo && h < hi) ||
        (h < 158 ? heightGroups[0] : heightGroups[heightGroups.length - 1]);
      text += `, рост ${g[0]} (${g[1]}–${g[2]} см)`;
      short += `, рост ${g[0]}`;
    }
    sizeText.textContent = text + ". Покажем модели этого размера на примерке.";
    if (!bSize.value || bSize.value === autoSize) {
      bSize.value = short;
      autoSize = short;
    }
  };
  chest.addEventListener("input", calcSize);
  height.addEventListener("input", calcSize);
  sizeBox.classList.add("is-empty");

  /* ---------- Запись на примерку: готовое сообщение в WhatsApp ---------- */
  const bDate = $("#bDate");
  const today = new Date();
  bDate.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $("#bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#bName");
    if (!name.value.trim()) { name.reportValidity(); return; }
    const mode = ($("input[name=bMode]:checked") || {}).value || "";
    const date = bDate.value ? bDate.value.split("-").reverse().join(".") : "пока не знаю";
    const lines = [
      "Здравствуйте! Хочу записаться на примерку.",
      `Имя: ${name.value.trim()}`,
      `Что нужно: ${mode}`,
      `Событие: ${$("#bOccasion").value}`,
      `Дата события: ${date}`,
      `Костюм: ${suitSelect.value || "пока не выбрал"}`
    ];
    if (bSize.value.trim()) lines.push(`Размер: ${bSize.value.trim()}`);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });
})();
