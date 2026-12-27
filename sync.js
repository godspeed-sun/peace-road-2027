// 資料層：Google 試算表（經 Apps Script）是唯一資料源；本機只存快取、待送出佇列與個人偏好。
const K = { cache: "PR5_CACHE", queue: "PR5_QUEUE", code: "PR5_CODE", prefs: "PR5_PREFS", pinHash: "PR5_PINHASH", pin: "PR5_PIN" };
const PREF_KEYS = ["lang", "activeDay", "riderDark", "riderDoneStops", "mobileTab"];

const clone = v => JSON.parse(JSON.stringify(v));
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { console.warn(e); } };

let state = {
  currentView: "portal", lang: "zh", activeDay: 1, riderDark: false, riderDoneStops: {}, role: "rider", mobileTab: "timeline",
  routeData: [], logistics9Days: [], contacts: [], checkIns: {}, stopNotes: {}, notices: {}, incidents: [],
  vans: { van1: { stopId: "d1s2", status: "moving" }, van2: { stopId: "d1s2", status: "following", riders: 0, bikes: 0 } }
};
let queue = load(K.queue, []);
let base = null;          // 伺服器資料 + 佇列中的修改
let online = true;
let lastSync = null;
let flushing = false;

const SHARED = ["routeData", "logistics9Days", "contacts", "checkIns", "stopNotes", "notices", "incidents", "vans"];
const pickShared = src => clone(Object.fromEntries(SHARED.map(k => [k, src[k]])));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function diffOps(prev, next) {
  const ops = [];
  next.routeData.forEach(d => {
    if (!same(d, prev.routeData.find(x => x.dayId === d.dayId))) ops.push({ type: "day", id: d.dayId, value: d });
  });
  next.logistics9Days.forEach(l => {
    if (!same(l, prev.logistics9Days.find(x => x.id === l.id))) ops.push({ type: "logi", id: l.id, value: l });
  });
  if (!same(prev.contacts, next.contacts)) ops.push({ type: "contacts", id: "all", value: next.contacts });
  if (!same(prev.vans, next.vans)) ops.push({ type: "vans", id: "all", value: next.vans });
  [["checkIns", "checkIn"], ["stopNotes", "note"], ["notices", "notice"]].forEach(([key, type]) => {
    new Set([...Object.keys(prev[key]), ...Object.keys(next[key])]).forEach(id => {
      if (!same(prev[key][id], next[key][id])) ops.push({ type, id, value: next[key][id] === undefined ? null : next[key][id] });
    });
  });
  const byId = list => Object.fromEntries(list.map(i => [i.id, i]));
  const a = byId(prev.incidents), b = byId(next.incidents);
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(id => {
    if (!same(a[id], b[id])) ops.push({ type: "incident", id, value: b[id] || null });
  });
  return clone(ops);
}

function applyLocal(data, op) {
  const upsert = (list, key, value) => {
    const i = list.findIndex(x => x[key] === value[key]);
    if (i >= 0) list[i] = value; else list.push(value);
  };
  const v = op.value === null ? null : clone(op.value);
  if (op.type === "day") upsert(data.routeData, "dayId", v);
  else if (op.type === "logi") upsert(data.logistics9Days, "id", v);
  else if (op.type === "contacts") data.contacts = v;
  else if (op.type === "vans") data.vans = v;
  else if (op.type === "incident") {
    data.incidents = data.incidents.filter(i => i.id !== op.id);
    if (v) data.incidents.unshift(v);
  } else {
    const map = data[{ checkIn: "checkIns", note: "stopNotes", notice: "notices" }[op.type]];
    if (v === null) delete map[op.id]; else map[op.id] = v;
  }
}

function adopt(serverData) {
  const data = clone(serverData);
  queue.forEach(op => applyLocal(data, op));
  Object.assign(state, data);
  base = pickShared(state);
}

function saveState() {
  store(K.prefs, Object.fromEntries(PREF_KEYS.map(k => [k, state[k]])));
  if (state.role !== "admin" || !base) return;
  const ops = diffOps(base, pickShared(state));
  if (!ops.length) return;
  ops.forEach(op => {
    // 同一目標只保留最後一次修改
    queue = queue.filter((q, i) => (flushing && i < flushing) || !(q.type === op.type && q.id === op.id));
    queue.push(op);
  });
  base = pickShared(state);
  store(K.queue, queue);
  updateSyncBar();
  flush();
}

async function api(body) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30000);
  try {
    // 用 text/plain 避免 CORS 預檢（Apps Script 不支援 OPTIONS）
    const res = await fetch(window.PR_API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), signal: ctrl.signal });
    const json = await res.json();
    online = true;
    return json;
  } catch (e) {
    online = false;
    return { ok: false, error: "offline" };
  } finally {
    clearTimeout(timer);
  }
}

const adminPin = () => sessionStorage.getItem(K.pin) || "";

function settingsOpen() {
  return !document.getElementById("modal-settings").classList.contains("hidden");
}

function received(data) {
  lastSync = new Date();
  store(K.cache, { data, at: lastSync.getTime() });
  if (settingsOpen() && !queue.length) return;   // 編輯表單開著時不抽換畫面
  adopt(data);
  if (!settingsOpen()) renderActiveView();
}

async function flush() {
  if (flushing || !queue.length || !adminPin()) return;
  flushing = queue.length;
  updateSyncBar();
  const res = await api({ action: "write", pin: adminPin(), ops: queue });
  const sent = flushing;
  flushing = false;
  if (res.ok) {
    queue = queue.slice(sent);
    store(K.queue, queue);
    received(res.data);
    updateSyncBar();
    if (queue.length) flush();
    return;
  }
  if (res.error === "auth") {
    sessionStorage.removeItem(K.pin);
    localStorage.removeItem(K.pinHash);
    state.role = "rider";
    renderActiveView();
    showToast("總控密碼已變更，請重新解鎖（未送出的修改仍保留）");
  } else if (res.error !== "offline") {
    showToast("❌ 寫入失敗：" + res.error);
  }
  updateSyncBar();
}

async function refresh() {
  const code = localStorage.getItem(K.code) || "";
  if (!code) return showGate();
  if (queue.length && adminPin()) return flush();
  const res = await api({ action: "get", code });
  if (res.ok) {
    hideGate();
    received(res.data);
  } else if (res.error === "auth") {
    localStorage.removeItem(K.code);
    localStorage.removeItem(K.cache);
    showGate("通行碼錯誤或已更換 / 암호가 올바르지 않습니다");
  } else if (!base) {
    showGate(window.PR_API_URL ? "連不上伺服器，請確認網路後再試 / 연결할 수 없습니다" : "尚未設定 config.js 的 API 網址");
  }
  updateSyncBar();
}

function updateSyncBar() {
  const el = document.getElementById("sync-bar");
  if (!el || !state) return;
  const ko = state.lang === "kr";
  const at = lastSync ? `${String(lastSync.getHours()).padStart(2, "0")}:${String(lastSync.getMinutes()).padStart(2, "0")}` : "--:--";
  let text = (ko ? "업데이트 " : "更新 ") + at;
  if (!online) text = (ko ? "오프라인 · 마지막 " : "離線中 · 顯示 ") + at + (ko ? "" : " 的資料");
  if (queue.length) text += ko ? ` · 미전송 ${queue.length}` : ` · ${queue.length} 筆待送出`;
  el.textContent = "⟳ " + text;
  el.className = `fixed bottom-20 lg:bottom-3 right-2 z-40 px-3 py-1.5 rounded-full text-[11px] font-extrabold shadow border ${
    queue.length ? "bg-amber-400 text-slate-900 border-amber-500" : online ? "bg-slate-900/80 text-slate-100 border-slate-700" : "bg-rose-600 text-white border-rose-700"
  }`;
  el.classList.toggle("hidden", !base);
}

function showGate(msg) {
  document.getElementById("gate").classList.remove("hidden");
  document.getElementById("gate-msg").textContent = msg || "";
}
function hideGate() {
  document.getElementById("gate").classList.add("hidden");
}
function submitGate(event) {
  event.preventDefault();
  const val = document.getElementById("gate-input").value.trim();
  if (!val) return;
  localStorage.setItem(K.code, val);
  document.getElementById("gate-msg").textContent = "讀取中… / 불러오는 중…";
  refresh();
}

async function hashPin(pin) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("pr2027:" + pin));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, "0")).join("");
}

function boot() {
  Object.assign(state, load(K.prefs, {}));
  const cached = load(K.cache, null);
  if (cached && localStorage.getItem(K.code)) {
    lastSync = new Date(cached.at);
    adopt(cached.data);
    enterView("portal");
  }
  refresh();
  setInterval(() => { if (!document.hidden) refresh(); }, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  window.addEventListener("online", refresh);
  window.addEventListener("offline", () => { online = false; updateSyncBar(); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(e => console.warn(e));
}
window.addEventListener("DOMContentLoaded", boot);
