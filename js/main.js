/* =====================================================================
 *  Page content, language switch, project details and contact.
 *  Text comes from js/data.js (English) and js/i18n.js (interface, Arabic).
 * ===================================================================== */
(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;
  const BASE = window.PORTFOLIO;
  const I18N = window.PORTFOLIO_I18N;
  let lang = root.lang === "ar" ? "ar" : "en";
  let topic = 0;
  const SERVICE_TOPIC = [0, 2, 1, 3, 4]; // each service row > its entry in contact.topics
  let chapter = -1;

  const ui = () => I18N[lang];
  const arabic = () => (lang === "ar" ? I18N.ar.data : {});
  const read = (path) => path.split(".").reduce((o, k) => o?.[k], ui());
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const list = (items) => items.map((x) => `<li>${esc(x)}</li>`).join("");
  const ltr = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`;
  const projects = () => BASE.projects.map((p) => ({ ...p, ...arabic().projects?.[p.id] }));

  function render() {
    const t = ui();
    root.lang = lang;
    root.dir = t.dir;
    document.title = t.docTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = read(el.dataset.i18n) ?? el.textContent; });
    $("#screen").src = `assets/laravel-dev-${lang === "ar" ? "arabic" : "profiler"}.webp`;
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = read(el.dataset.i18nAlt); });
    $("#lang").textContent = t.langLabel;
    $("#lang").lang = lang === "ar" ? "en" : "ar";
    labelPause();

    $("#chapters").setAttribute("aria-label", t.film.chapters);
    $("#chapters").innerHTML = t.film.names.map((n, i) => `<li><button type="button" data-chapter="${i}"><i></i><span>${esc(n)}</span></button></li>`).join("");
    chapter = -1;

    $("#services").innerHTML = t.build.items
      .map((s, i) => `<li><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><div><p class="kit">${ltr(s.k)}</p><a class="link" href="#brief" data-topic="${SERVICE_TOPIC[i]}" aria-label="${esc(`${t.build.ask}: ${s.t}`)}">${esc(t.build.ask)}</a></div></li>`).join("");

    $("#projects").innerHTML = projects()
      .map((p) => `<li><button type="button" data-project="${p.id}">
        <span class="p-name">${esc(p.title.split(" — ")[0])}</span>
        <span class="p-about">${esc(p.description)}</span>
        <span class="p-tech">${ltr(p.tech.slice(0, 4).join(", "))}</span>
        <span class="p-open">${esc(t.work.open)}</span></button></li>`).join("");

    $("#tools").innerHTML = BASE.tools
      .map((x) => `<li><a href="${x.url}" target="_blank" rel="noopener"><strong>${ltr(x.name)}</strong><span>${esc(t.work.tools[x.id])}</span><small>${ltr(x.lang)}</small></a></li>`).join("");

    // Roles at the same company, one after the other, share one heading
    const companies = [];
    BASE.experience.map((job, i) => ({ ...job, ...arabic().experience?.[i] })).forEach((j) => {
      const prev = companies.at(-1);
      if (prev?.name === j.company) prev.roles.push(j);
      else companies.push({ name: j.company, place: j.location, roles: [j] });
    });
    $("#jobs").innerHTML = companies
      .map((c) => `<li><div class="company"><h3>${esc(c.name)}</h3><p class="when">${esc(c.place)}</p></div>
        <div class="roles">${c.roles.map((r) => `<div><p class="as">${esc(r.role)}</p><p class="when">${esc(r.period)}</p><ul>${list(r.points)}</ul></div>`).join("")}</div></li>`).join("");

    const edu = arabic().education || BASE.education;
    $("#credits").innerHTML =
      Object.entries(BASE.skills).filter(([g]) => g !== "Leadership")
        .map(([g, items]) => `<div><dt>${esc(t.skills.groups?.[g] || g)}</dt><dd><ul>${items.map((s) => `<li>${ltr(s.name)}</li>`).join("")}</ul></dd></div>`).join("") +
      `<div><dt>${esc(t.skills.education)}</dt><dd><ul class="edu">${edu.map((e) => `<li>${esc(e.title)}<small>${esc(e.org)}. ${esc(e.score)}</small></li>`).join("")}</ul></dd></div>` +
      `<div><dt>${esc(t.skills.languages)}</dt><dd><ul>${list(t.skills.languagesValue)}</ul></dd></div>`;

    $("#topics").innerHTML = t.contact.topics
      .map((x, i) => `<label><input type="radio" name="topic" value="${i}"${i === topic ? " checked" : ""}><span>${esc(x)}</span></label>`).join("");
    setMessage();
    window.FILM?.refresh();
  }

  // The two languages have different heights: hold the block being read where it is
  function keepPlace(change) {
    const blocks = () => [...document.querySelectorAll(".wrap h2, .wrap h3, #topics, .reach")];
    const i = scrollY < $("#build").offsetTop ? -1 : blocks().findIndex((el) => el.getBoundingClientRect().bottom > 70);
    const before = i < 0 ? 0 : blocks()[i].getBoundingClientRect().top;
    change();
    if (i >= 0) scrollBy({ top: blocks()[i].getBoundingClientRect().top - before, behavior: "instant" });
  }

  function setMessage() {
    const c = ui().contact;
    const text = c.message.replace("{topic}", c.topics[topic]);
    const phone = BASE.contact.phone.replace(/\D/g, "");
    const body = encodeURIComponent(text);
    $("#message").textContent = text;
    $("#whatsapp").href = `https://wa.me/${phone}?text=${body}`;
    $("#telegram").href = `https://t.me/+${phone}?text=${body}`;
    $("#send").href = `mailto:${BASE.contact.email}?subject=${encodeURIComponent(`${c.subject} ${c.topics[topic]}`)}&body=${body}`;
  }

  function labelPause() {
    const p = window.FILM?.paused;
    $("#pause").setAttribute("aria-label", p ? ui().film.play : ui().film.pause);
    $("#pause").classList.toggle("is-paused", !!p);
  }

  /* ------------------------- Project details ------------------------ */
  const dialog = $("#dialog");

  function showProject(id) {
    const t = ui().dialog, f = ui().film;
    let title, text, body, links = [];
    if (id === "laravel-dev") {
      const ld = BASE.laravelDev, mods = arabic().laravelDevModules || {};
      title = ld.name;
      text = ui().ld.line;
      body = `<div class="shots">${["sites", "database", "arabic"].map((n) => `<img src="assets/laravel-dev-${n}.webp" width="1500" height="938" loading="lazy" alt="">`).join("")}</div>
        <h3>${esc(t.modules)}</h3><dl>${ld.modules.map((m) => `<div><dt>${esc(mods[m.id]?.label || m.label)}</dt><dd>${esc(mods[m.id]?.summary || m.summary)}</dd></div>`).join("")}</dl>
        <h3>${esc(t.tech)}</h3><p>${ltr(ld.tech.join(", "))}</p>`;
      links = [["https://github.com/X-Dynamite-X/laravel-dev-tool", f.source]];
    } else {
      const p = projects().find((x) => x.id === id);
      if (!p) return;
      title = p.title;
      text = p.description;
      body = `<h3>${esc(t.challenge)}</h3><p>${esc(p.challenge || p.architecture.challenge)}</p>
        <h3>${esc(t.solution)}</h3><p>${esc(p.solution || p.architecture.solution)}</p>
        <h3>${esc(t.features)}</h3><ul>${list(p.features)}</ul>
        <h3>${esc(t.tech)}</h3><p>${ltr(p.tech.join(", "))}</p>`;
      if (p.links.demo) links.push([p.links.demo, f.visit]);
      if (p.links.github) links.push([p.links.github, f.source]);
    }
    $("#dialogBody").innerHTML = `<button class="link close" type="button" data-close autofocus>${esc(t.close)}</button>
      <h2 id="dialogTitle">${esc(title)}</h2><p class="lead">${esc(text)}</p>${body}
      ${links.length ? `<p class="actions">${links.map(([u, l]) => `<a class="btn" href="${u}" target="_blank" rel="noopener">${esc(l)}</a>`).join("")}</p>` : ""}`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("on"), 2200);
  }

  /* ----------------------------- Events ----------------------------- */
  document.addEventListener("click", async (e) => {
    const ask = e.target.closest("[data-topic]");
    if (ask) { // the link itself scrolls to the contact section
      topic = +ask.dataset.topic;
      document.querySelectorAll("[name=topic]")[topic].checked = true;
      setMessage();
      return;
    }
    const el = e.target.closest("button, dialog");
    if (!el) return;
    if (el.dataset.project) showProject(el.dataset.project);
    else if (el.dataset.chapter) window.FILM.goTo(+el.dataset.chapter);
    else if ("close" in el.dataset || e.target === dialog) dialog.close();
    else if (el.id === "pause") { window.FILM.toggle(); labelPause(); }
    else if (el.dataset.copy) {
      try { await navigator.clipboard.writeText(el.dataset.copy); toast(ui().contact.copied); }
      catch { toast(ui().contact.copyFailed); }
    } else if (el.id === "lang") {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("portfolio-lang", lang); } catch {}
      keepPlace(render);
    }
  });
  $("#brief").addEventListener("submit", (e) => e.preventDefault());
  $("#topics").addEventListener("change", (e) => { topic = +e.target.value; setMessage(); });

  document.addEventListener("film:story", (e) => {
    const at = Math.min(Math.floor(e.detail + 0.24), window.PORTFOLIO_I18N.en.film.names.length - 1);
    const buttons = $("#chapters").querySelectorAll("button");
    buttons.forEach((b, i) => b.style.setProperty("--p", Math.min(1, Math.max(0, (e.detail - i + 0.24) / (i === buttons.length - 1 ? 0.79 : 1)))));
    if (at !== chapter) {
      chapter = at;
      buttons.forEach((b, i) => (i === at ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    }
  });

  render();
  // Fetch the other language's font and picture early, so switching does not flicker
  addEventListener("load", () => {
    document.fonts.load('700 1em "Almarai"', "ع");
    document.fonts.load('400 1em "Almarai"', "ع");
    for (const n of ["arabic", "profiler"]) new Image().src = `assets/laravel-dev-${n}.webp`;
  });
})();
