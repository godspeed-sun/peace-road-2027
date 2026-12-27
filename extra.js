// 新增功能：快速改時間（順移後續站點）、當日公告、韓文顯示、總控解鎖、密碼與備份。

// ---- 總控解鎖：密碼由伺服器驗證；離線時比對本機上次驗證成功的雜湊 ----
async function verifyPin() {
  const val = document.getElementById("pin-input").value.trim();
  const err = document.getElementById("pin-error");
  if (!val) return;
  err.classList.add("hidden");
  const res = await api({ action: "auth", pin: val });
  const offlineOk = res.error === "offline" && localStorage.getItem(K.pinHash) === await hashPin(val);
  if (!res.ok && !offlineOk) {
    err.textContent = res.error === "offline" ? "離線中無法驗證（此裝置需曾連網解鎖過）" : "密碼錯誤，請重新輸入";
    err.classList.remove("hidden");
    return;
  }
  sessionStorage.setItem(K.pin, val);
  if (res.ok) localStorage.setItem(K.pinHash, await hashPin(val));
  state.role = "admin";
  closeModal("modal-pin");
  renderCommand();
  showToast(t("toastUnlocked"));
  flush();
}

// ---- 改時間：本站改了，後面各站一起順移 ----
function shiftFrom(dayObj, idx, newTime, cascade) {
  const delta = toMins(newTime) - toMins(dayObj.stops[idx].planned);
  dayObj.stops[idx].planned = newTime;
  if (cascade) dayObj.stops.slice(idx + 1).forEach(s => { s.planned = toHHMM(toMins(s.planned) + delta); });
  if (idx === 0) {
    const item = state.logistics9Days.find(l => l.dayId === dayObj.dayId);
    if (item) item.departTime = newTime;
  }
}

let activeTimeStopId = null;
function openTimeModal(stopId) {
  if (state.role !== "admin") return;
  const stop = getActiveDayObj().stops.find(s => s.id === stopId);
  if (!stop) return;
  activeTimeStopId = stopId;
  document.getElementById("time-stop-name").textContent = stop.nameZh;
  document.getElementById("time-input").value = stop.planned;
  document.getElementById("time-cascade").checked = true;
  openModal("modal-time");
}
function nudgeTime(mins) {
  const el = document.getElementById("time-input");
  el.value = toHHMM(toMins(el.value) + mins);
}
function saveTime() {
  const dayObj = getActiveDayObj();
  const idx = dayObj.stops.findIndex(s => s.id === activeTimeStopId);
  const val = document.getElementById("time-input").value;
  if (idx < 0 || !val) return;
  shiftFrom(dayObj, idx, val, document.getElementById("time-cascade").checked);
  saveState(); closeModal("modal-time"); renderCommand(); showToast(t("toastSaved"));
}

// ---- 當日公告 ----
function openNoticeModal() {
  if (state.role !== "admin") return;
  const n = state.notices[state.activeDay];
  document.getElementById("notice-textarea").value = n ? n.text : "";
  document.getElementById("notice-day").textContent = getActiveDayObj().dayLabel;
  openModal("modal-notice");
}
function saveNotice(clear) {
  const text = clear ? "" : document.getElementById("notice-textarea").value.trim();
  if (text) state.notices[state.activeDay] = { text, updatedAt: getNowHHMM() };
  else delete state.notices[state.activeDay];
  saveState(); closeModal("modal-notice"); renderCommand(); showToast(t("toastSaved"));
}

const noteText = n => (state.lang === "kr" && n.textKr) ? n.textKr : n.text;

function renderNotices() {
  const n = state.notices[state.activeDay];
  ["r-notice", "c-notice"].forEach(id => {
    const el = document.getElementById(id);
    el.classList.toggle("hidden", !n);
    el.textContent = n ? `📢 ${noteText(n)}（${n.updatedAt}）` : "";
  });
  document.getElementById("c-btn-notice").classList.toggle("hidden", state.role !== "admin");
}

// ---- 試算表直接改第 1 站以外的資料後，畫面仍以試算表為準；總表出發時間改動則順移整天 ----
function applyDepartTime(item, val) {
  const m = String(val).match(/(\d{1,2})\s*[:：]\s*(\d{2})/);
  const dayObj = state.routeData.find(d => d.dayId === item.dayId);
  if (!m || !dayObj) return;
  const time = `${m[1].padStart(2, "0")}:${m[2]}`;
  shiftFrom(dayObj, 0, time, true);
  item.departTime = val;
  showToast(`✅ 已同步出發時間 (${time}) 並順移當日各站`);
}

// ---- 密碼、備份、清除演練資料 ----
async function changeSecret(field) {
  const input = document.getElementById(field === "newPin" ? "new-pin-input" : "new-code-input");
  const val = input.value.trim();
  if (val.length < 6) return showToast("至少需 6 個字元");
  const res = await api({ action: "secrets", pin: adminPin(), [field]: val });
  if (!res.ok) return showToast("❌ 更新失敗，請確認網路");
  if (field === "newPin") {
    sessionStorage.setItem(K.pin, val);
    localStorage.setItem(K.pinHash, await hashPin(val));
  } else {
    localStorage.setItem(K.code, val);
  }
  input.value = "";
  showToast("✅ 已更新");
}

function exportJsonBackup() {
  const blob = new Blob([JSON.stringify(pickShared(state), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `PEACE_ROAD_2027_Backup_${getNowHHMM().replace(":", "")}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("✅ 已匯出 JSON 備份檔");
}

function importJsonBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!Array.isArray(parsed.routeData)) throw new Error("Invalid");
      SHARED.forEach(k => { if (parsed[k]) state[k] = parsed[k]; });
      saveState(); renderCommand(); renderSettingsTab(); showToast("✅ 已匯入備份並寫回試算表");
    } catch (err) {
      showToast("❌ 匯入失敗：檔案格式錯誤");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

let cmdResetArmed2 = false;
function handleCmdResetClick() {
  const btn = document.getElementById("btn-reset-all");
  if (!cmdResetArmed2) {
    cmdResetArmed2 = true;
    btn.textContent = "再點一次確認清除！";
    setTimeout(() => { cmdResetArmed2 = false; if (btn) btn.textContent = "清除打卡、註記、公告與突發紀錄"; }, 4000);
    return;
  }
  cmdResetArmed2 = false;
  state.checkIns = {}; state.stopNotes = {}; state.notices = {}; state.incidents = [];
  state.vans = { van1: { stopId: "d1s2", status: "moving" }, van2: { stopId: "d1s2", status: "following", riders: 0, bikes: 0 } };
  saveState(); renderCommand(); renderSettingsTab(); showToast("✅ 已清除演練資料");
}
