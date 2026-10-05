"use strict";

const $ = (sel) => document.querySelector(sel);
const KIND_ICON = {
  windows: "🖥️", mac: "💻", linux: "🐧", server: "🗄️", phone: "📱",
  printer: "🖨️", router: "📡", appliance: "📦", unknown: "❔",
};
const KIND_LABEL = {
  windows: "Windows PC", mac: "Mac", linux: "Linux", server: "Server", phone: "Phone/tablet",
  printer: "Printer", router: "Router", appliance: "Smart device", unknown: "Unknown",
};
const COMPUTER_KINDS = new Set(["windows", "mac", "linux", "server"]);
const REMOTE_SERVICES = new Set(["rdp", "vnc", "ssh", "rustdesk"]);

const state = { inv: null, filter: "computers", view: "list", query: "", editing: null, scanTimer: null };

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function api(method, path, body) {
  const opts = { method, headers: {}, credentials: "same-origin" };
  if (body !== undefined) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(path, opts);
  let data = {};
  try { data = await res.json(); } catch (_) { /* empty body */ }
  if (res.status === 401 && path !== "/api/login") showLogin();
  if (!res.ok) throw Object.assign(new Error(data.error || res.statusText), { status: res.status, data });
  return data;
}

function ago(ts) {
  if (!ts) return "never";
  const s = Math.max(0, Date.now() / 1000 - ts);
  if (s < 60) return "just now";
  if (s < 3600) return Math.round(s / 60) + " min ago";
  if (s < 86400) return Math.round(s / 3600) + " h ago";
  return Math.round(s / 86400) + " d ago";
}

function label(d) { return d.nickname || d.name || d.ip; }

function isComputer(d) {
  return COMPUTER_KINDS.has(d.kind) || (d.services || []).some((s) => REMOTE_SERVICES.has(s));
}

// ---------------------------------------------------------------- auth

function showLogin() {
  $("#app").hidden = true;
  $("#login").hidden = false;
  $("#login-password").focus();
}

async function showApp() {
  $("#login").hidden = true;
  $("#app").hidden = false;
  await refresh();
  const st = await api("GET", "/api/scan");
  if (st.running) watchScan();
  else if (!state.inv.devices.length) startScan();
}

$("#login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("#login-error").textContent = "";
  try {
    await api("POST", "/api/login", { password: $("#login-password").value });
    $("#login-password").value = "";
    await showApp();
  } catch (err) {
    $("#login-error").textContent = err.message;
  }
});

// ---------------------------------------------------------------- data

async function refresh() {
  state.inv = await api("GET", "/api/devices");
  render();
}

function visibleDevices() {
  const q = state.query.trim().toLowerCase();
  const rank = (d) => (d.favorite ? 0 : 2) + (d.online ? 0 : 1);
  return state.inv.devices.slice().sort((a, b) => rank(a) - rank(b)).filter((d) => {
    if (d.hidden && state.filter !== "all") return false;
    if (state.filter === "computers" && !isComputer(d)) return false;
    if (state.filter === "online" && !d.online) return false;
    if (!q) return true;
    return [label(d), d.name, d.ip, d.mac, d.vendor, d.notes, d.kind]
      .some((v) => v && String(v).toLowerCase().includes(q));
  });
}

function render() {
  const inv = state.inv;
  const online = inv.devices.filter((d) => d.online).length;
  const computers = inv.devices.filter(isComputer).length;
  $("#summary").textContent = inv.scanned_at
    ? `${inv.devices.length} devices · ${online} online · ${computers} computers · ${inv.cidr || ""} · scanned ${ago(inv.scanned_at)}`
    : "Not scanned yet";
  const devices = visibleDevices();
  $("#empty").hidden = devices.length > 0;
  $("#list").hidden = state.view !== "list";
  $("#map").hidden = state.view !== "map";
  if (state.view === "list") $("#list").innerHTML = devices.map(card).join("");
  else renderMap(devices);
}

// ---------------------------------------------------------------- list view

function actionButtons(d) {
  const g = d.guac_links || {};
  const a = d.app_links || {};
  const out = [];
  // Best "view and control in the browser" option first.
  for (const [proto, text] of [["rdp", "Control (RDP)"], ["vnc", "Control (VNC)"], ["ssh", "Terminal (SSH)"]]) {
    if (g[proto]) out.push(`<a class="btn primary" href="${esc(g[proto])}" target="_blank" rel="noopener">${text}</a>`);
  }
  for (const [proto, text] of [["rdp", "RDP app"], ["vnc", "VNC app"], ["ssh", "SSH app"]]) {
    if (a[proto]) out.push(`<a class="btn${out.length || !d.online ? "" : " primary"}" href="${esc(a[proto])}">${text}</a>`);
  }
  if (a.rdp) out.push(`<a class="btn" href="/api/devices/${esc(d.id)}/connect.rdp">.rdp file</a>`);
  if (a.web) out.push(`<a class="btn" href="${esc(a.web)}" target="_blank" rel="noopener">Web page</a>`);
  if (a.smb) out.push(`<a class="btn" href="${esc(a.smb)}">Files</a>`);
  if (d.mac && !d.online) {
    out.unshift(`<button class="btn primary" type="button" data-wake="${esc(d.id)}">Wake</button>`);
  }
  out.push(`<button class="btn" type="button" data-edit="${esc(d.id)}">Edit</button>`);
  return out.join("");
}

function hintFor(d) {
  const svc = new Set(d.services || []);
  if (!d.online) return "Offline. If Wake-on-LAN is enabled on it, tap Wake.";
  if (svc.has("rustdesk")) return "RustDesk direct-IP access is on: open RustDesk on your phone and connect to " + d.ip + ".";
  if (isComputer(d) && ![...svc].some((s) => REMOTE_SERVICES.has(s))) {
    if (d.kind === "windows") return "No remote access enabled. Run scripts/enable-remote-windows.ps1 on this PC (Windows Home: install RustDesk or TightVNC).";
    if (d.kind === "mac") return "No remote access enabled. On the Mac: System Settings → General → Sharing → Screen Sharing.";
    return "No remote access enabled. Run scripts/enable-remote-linux.sh on it.";
  }
  if (((d.app_links || {}).rdp || (d.app_links || {}).vnc) && !Object.keys(d.guac_links || {}).length) {
    return "Set up Guacamole (⚙ Settings) to view and control it right in this browser.";
  }
  return "";
}

function card(d) {
  const services = (d.services || []).map((s) =>
    `<span class="chip${REMOTE_SERVICES.has(s) ? " remote" : ""}">${esc(s.toUpperCase())}</span>`).join("");
  const tags = [];
  if (d.is_self) tags.push('<span class="chip">THIS HUB</span>');
  if (d.is_gateway) tags.push('<span class="chip">ROUTER</span>');
  const hint = hintFor(d);
  const meta = [d.ip, d.vendor, d.online ? "" : "last seen " + ago(d.last_seen)].filter(Boolean).join(" · ");
  return `
    <article class="card${d.online ? "" : " offline"}" id="dev-${esc(d.id)}">
      <div class="card-head">
        <div class="kind-icon" title="${esc(KIND_LABEL[d.kind] || d.kind)}">${KIND_ICON[d.kind] || "❔"}</div>
        <div class="card-title">
          <h2><span class="dot${d.online ? " on" : ""}" title="${d.online ? "Online" : "Offline"}"></span>
            <span class="name">${esc(label(d))}</span>${d.favorite ? " ★" : ""}</h2>
          <p>${esc(meta)}</p>
          ${d.notes ? `<p>${esc(d.notes)}</p>` : ""}
        </div>
      </div>
      ${services || tags.length ? `<div class="chips">${tags.join("")}${services}</div>` : ""}
      ${hint ? `<p class="hint">${esc(hint)}</p>` : ""}
      <div class="card-actions">${actionButtons(d)}</div>
    </article>`;
}

// ---------------------------------------------------------------- map view

function renderMap(devices) {
  // Size the drawing to the screen so labels stay readable on a phone.
  const W = Math.max(340, Math.min(900, $("#map").clientWidth || 400));
  const narrow = W < 600;
  const gw = devices.find((d) => d.is_gateway);
  const others = devices.filter((d) => d !== gw);
  const perRing = narrow ? 8 : 14;
  const rings = Math.max(1, Math.ceil(others.length / perRing));
  const maxRx = W / 2 - 55;
  const stretch = narrow ? 1.35 : 0.7;
  const H = 2 * maxRx * stretch + 140;
  const cx = W / 2, cy = H / 2;
  const nodes = others.map((d, i) => {
    const ring = Math.floor(i / perRing);
    const inRing = Math.min(perRing, others.length - ring * perRing);
    const angle = (2 * Math.PI * (i % perRing)) / inRing - Math.PI / 2 + ring * 0.35;
    const rx = (maxRx * (ring + 1)) / rings;
    return { d, x: cx + rx * Math.cos(angle), y: cy + rx * stretch * Math.sin(angle) };
  });
  const node = (n, cls) => `
    <g class="node ${cls}${n.d.online ? " on" : ""}" data-goto="${esc(n.d.id)}" transform="translate(${n.x},${n.y})">
      <circle r="24"></circle>
      <text dy="7" style="font-size:20px">${KIND_ICON[n.d.kind] || "❔"}</text>
      <text dy="42">${esc(label(n.d).slice(0, 16))}</text>
      ${label(n.d) !== n.d.ip ? `<text class="sub" dy="56">${esc(n.d.ip)}</text>` : ""}
    </g>`;
  const centre = { d: gw || { id: "", kind: "router", ip: state.inv.gateway || "", name: "Router", online: true }, x: cx, y: cy };
  $("#map").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Network map: ${others.length + 1} devices">
      ${nodes.map((n) => `<line class="link" x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}"></line>`).join("")}
      ${node(centre, "hub")}
      ${nodes.map((n) => node(n, "")).join("")}
    </svg>`;
}

// ---------------------------------------------------------------- actions

document.addEventListener("click", async (e) => {
  const wake = e.target.closest("[data-wake]");
  const edit = e.target.closest("[data-edit]");
  const go = e.target.closest("[data-goto]");
  if (wake) {
    wake.disabled = true;
    try {
      await api("POST", `/api/devices/${wake.dataset.wake}/wake`, {});
      wake.textContent = "Sent ✓";
      setTimeout(startScan, 45000); // give it time to boot, then look again
    } catch (err) { alert(err.message); wake.disabled = false; }
  } else if (edit) {
    openEdit(edit.dataset.edit);
  } else if (go && go.dataset.goto) {
    state.view = "list";
    setSeg("view", "list");
    render();
    const el = document.getElementById("dev-" + go.dataset.goto);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

function setSeg(attr, value) {
  document.querySelectorAll(`[data-${attr}]`).forEach((b) => b.classList.toggle("on", b.dataset[attr] === value));
}
document.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => {
  state.filter = b.dataset.filter; setSeg("filter", state.filter); render();
}));
document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
  state.view = b.dataset.view; setSeg("view", state.view); render();
}));
$("#search").addEventListener("input", (e) => { state.query = e.target.value; render(); });

// Scanning
async function startScan() {
  try { await api("POST", "/api/scan", {}); } catch (err) { if (err.status !== 409) return banner(err.message); }
  watchScan();
}
function watchScan() {
  $("#scan-btn").disabled = true;
  $("#scan-progress").hidden = false;
  clearInterval(state.scanTimer);
  state.scanTimer = setInterval(async () => {
    const st = await api("GET", "/api/scan").catch(() => null);
    if (!st) return;
    const pct = st.total ? (st.done / st.total) * 100 : 5;
    $("#scan-progress div").style.width = pct + "%";
    $("#scan-btn").textContent = st.running ? (st.stage || "Scanning") + "…" : "Scan";
    if (!st.running) {
      clearInterval(state.scanTimer);
      $("#scan-btn").disabled = false;
      $("#scan-progress").hidden = true;
      banner(st.error);
      refresh();
    }
  }, 1000);
}
$("#scan-btn").addEventListener("click", startScan);

function banner(msg) {
  $("#banner").hidden = !msg;
  $("#banner").textContent = msg || "";
}

// Edit dialog
function openEdit(id) {
  const d = state.inv.devices.find((x) => x.id === id);
  if (!d) return;
  state.editing = d;
  const f = $("#edit-form");
  $("#edit-title").textContent = label(d);
  f.nickname.value = d.nickname || "";
  f.kind_override.value = d.kind_override || "";
  f.ssh_user.value = d.ssh_user || "";
  f.notes.value = d.notes || "";
  f.favorite.checked = !!d.favorite;
  f.hidden.checked = !!d.hidden;
  const names = Object.entries(d.names || {}).map(([k, v]) => `${k}: ${v}`).join(", ");
  const rows = [
    ["IP", d.ip], ["MAC", d.mac || "unknown"], ["Vendor", d.vendor || "unknown"],
    ["Detected as", KIND_LABEL[d.kind] || d.kind], ["Names", names || "none"],
    ["Open ports", (d.ports || []).join(", ") || "none"],
    ["First seen", d.first_seen ? new Date(d.first_seen * 1000).toLocaleString() : "?"],
    ["Last seen", d.last_seen ? new Date(d.last_seen * 1000).toLocaleString() : "?"],
  ];
  $("#edit-details").innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
  $("#edit-dialog").showModal();
}
$("#edit-dialog").addEventListener("close", async () => {
  if ($("#edit-dialog").returnValue !== "save" || !state.editing) return;
  const f = $("#edit-form");
  try {
    await api("PATCH", `/api/devices/${state.editing.id}`, {
      nickname: f.nickname.value, kind_override: f.kind_override.value, ssh_user: f.ssh_user.value,
      notes: f.notes.value, favorite: f.favorite.checked, hidden: f.hidden.checked,
    });
    await refresh();
  } catch (err) { alert(err.message); }
});

// Settings dialog
$("#settings-btn").addEventListener("click", async () => {
  const s = await api("GET", "/api/settings");
  const f = $("#settings-form");
  f.cidr.value = s.cidr || "";
  f.scan_interval_min.value = s.scan_interval_min || 15;
  f.guac_url.value = s.guacamole.url || "";
  f.guac_username.value = s.guacamole.username || "";
  f.guac_password.value = "";
  $("#detected-cidr").textContent = s.detected_cidr ? `Last scan used ${s.detected_cidr}. Leave blank to auto-detect.` : "Leave blank to auto-detect.";
  $("#guac-pw-note").textContent = s.guacamole.password_set ? "A password is saved; leave blank to keep it." : "";
  $("#settings-msg").textContent = "";
  $("#settings-dialog").showModal();
});

function settingsBody() {
  const f = $("#settings-form");
  return {
    cidr: f.cidr.value, scan_interval_min: Number(f.scan_interval_min.value || 15),
    guacamole: { url: f.guac_url.value, username: f.guac_username.value, password: f.guac_password.value },
  };
}

$("#settings-form").addEventListener("submit", async (e) => {
  if (e.submitter && e.submitter.value === "save") {
    e.preventDefault();
    try {
      await api("PATCH", "/api/settings", settingsBody());
      $("#settings-dialog").close();
    } catch (err) { $("#settings-msg").textContent = err.message; }
  }
});

$("#guac-sync-btn").addEventListener("click", async () => {
  $("#settings-msg").textContent = "Syncing…";
  try {
    await api("PATCH", "/api/settings", settingsBody());
    const r = await api("POST", "/api/guacamole/sync", {});
    $("#settings-msg").textContent = `Done: ${r.devices} computers are ready in Guacamole.`;
    refresh();
  } catch (err) { $("#settings-msg").textContent = err.message; }
});

$("#logout-btn").addEventListener("click", async () => {
  await api("POST", "/api/logout", {}).catch(() => {});
  $("#settings-dialog").close();
  showLogin();
});

// Keep the list fresh while the page is open.
setInterval(() => { if (!document.hidden && !$("#app").hidden) refresh().catch(() => {}); }, 30000);

(async function init() {
  const s = await api("GET", "/api/session").catch(() => ({ authenticated: false }));
  if (s.authenticated) showApp(); else showLogin();
})();
