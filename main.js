// Renders the page from data.js. You normally don't need to edit this file.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const address = SITE.server.address;

  $("tagline").textContent = SITE.tagline;
  $("sign-address").innerHTML = esc(address).replace(/\./g, ".<wbr>");
  $("sign-version").textContent = "Minecraft " + SITE.server.version;
  $("discord-join").href = SITE.discord.invite;

  // Exits on the sign: first few companies
  $("exits").innerHTML = SITE.companies.slice(0, 4).map((c, i) =>
    `<li><span class="exit-n">Exit ${i + 1}</span><span>${esc(c.name)}</span></li>`).join("");

  // Copy
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.textContent;
    const done = () => { btn.textContent = "Copied"; setTimeout(() => { btn.textContent = label; }, 1600); };
    btn.addEventListener("click", () => {
      const fallback = () => {
        const t = document.createElement("textarea");
        t.value = address; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
        document.body.removeChild(t);
      };
      try { navigator.clipboard.writeText(address).then(done, fallback); } catch (e) { fallback(); }
    });
  });

  // About
  $("about-text").innerHTML = SITE.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("facts").innerHTML = Object.entries(SITE.facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

  // Companies
  $("co-list").innerHTML = SITE.companies.map((c, i) => `
    <li>
      <span class="co-n">${i + 1}</span>
      <div class="co-body">
        <h3>${esc(c.name)}</h3><p class="kind">${esc(c.kind)}</p>
        <p>${esc(c.text)}</p>
        ${c.url ? `<a class="co-link" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.urlLabel || "Visit")}</a>` : ""}
      </div>
    </li>`).join("");

  $("join-steps").innerHTML = SITE.join.map((s) => `<li>${s}</li>`).join("");
  $("rules-list").innerHTML = SITE.rules.map((r) => `<li>${esc(r)}</li>`).join("");

  $("news-list").innerHTML = SITE.news.map((n) => `
    <li class="${n.highlight ? "hl" : ""}"><span class="when">${esc(n.date)}</span>
    <div><h3>${esc(n.title)}${n.highlight ? '<span class="pill">New</span>' : ""}</h3><p>${esc(n.text)}</p></div></li>`).join("");

  $("gallery-list").innerHTML = SITE.gallery.length
    ? SITE.gallery.map((g) => `<figure class="shot"><a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${esc(g.caption || "Pacificana screenshot")}" loading="lazy"></a>${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join("")
    : `<p class="empty">Screenshots are coming soon.</p>`;

  if (SITE.team.length) {
    $("team").hidden = false; $("nav-team").hidden = false;
    $("team-list").innerHTML = SITE.team.map((m) => `<li><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></li>`).join("");
  }

  // Status
  function setStatus(kind, text) { $("status").className = "status " + kind; $("status-text").textContent = text; }
  try {
    fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(address)).then((r) => r.json()).then((d) => {
      if (d && d.online) setStatus("online", "Online" + (d.players && typeof d.players.online === "number" ? ", " + d.players.online + " playing" : ""));
      else if (d && d.online === false) setStatus("offline", "Offline");
      else setStatus("unknown", "Status unavailable");
    }).catch(() => setStatus("unknown", "Status unavailable"));
  } catch (e) { setStatus("unknown", "Status unavailable"); }

  try {
    fetch("https://discord.com/api/v10/invites/" + encodeURIComponent(SITE.discord.code) + "?with_counts=true").then((r) => r.json()).then((d) => {
      if (d && d.approximate_member_count) $("discord-counts").textContent = `${d.approximate_presence_count || 0} online, ${d.approximate_member_count} members in the Discord`;
    }).catch(() => {});
  } catch (e) { /* ignore */ }

  // Current section in nav
  const links = Array.from(document.querySelectorAll(".nav a"));
  const byId = {}; links.forEach((a) => { byId[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = byId[e.target.id]; if (a) a.setAttribute("aria-current", "true");
    }), { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(byId).forEach((id) => { const el = $(id); if (el) io.observe(el); });
  }
})();
