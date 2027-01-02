const I18N = {
      zh: {
        langBtn: "한국어",
        // Portal
        pBadge: "台中教會 → 基隆陰陽海｜5天 304 km｜20人車隊＋2部9人座",
        pTitle: "請選擇您的操作模式",
        pSubtitle: "騎士請點左側進入手機車架導航版；總控請點右側進入筆電指揮管理系統",
        pRiderTag: "📱 手機車架專用",
        pRiderTitle: "騎士專用導航版",
        pRiderDesc: "Day 1～Day 5 超大按鈕一鍵切換、單站與全程 Google Maps 導航、日光／深色高對比與一鍵呼叫 2 號保母車。",
        pRiderCta: "立即進入導航畫面",
        pCmdTag: "🖥️ 總控筆電管理",
        pCmdTitle: "行動指揮系統",
        pCmdDesc: "總控 PIN 碼權限管理、打卡動態重算 ETA 與日落預警、雙車調度、站點現場註記、設定中心與一鍵複製 LINE 導航／戰報。",
        pCmdCta: "進入總控指揮戰情室",
        pFooter: "💡 兩大模式共用相同行程資料與中／韓雙語設定；進入後可隨時點擊左上角「🏠」返回切換模式。",
        // Rider Mode
        rTitle: "PEACE ROAD 騎士導航",
        rSub: "台中 → 基隆陰陽海｜車架專用",
        rSosBtn: "求救",
        rProgressLbl: "今日進度",
        rFullRouteBtn: "本日總路線地圖 (Google Maps)",
        rDistPrefix: "總里程 ",
        rNavBtn: "開始導航到這站",
        rNextBadge: "👉 下一站目標",
        rDoneBadge: "✅ 已到達",
        rMarkDone: "已到達(挑戰下一站)",
        rUndoDone: "取消到達",
        rResetBtn: "↺ 清除本日「已到達」勾選紀錄",
        rResetConfirm: "再按一次確認清除本日紀錄",
        rResetToast: "✅ 已清除本日到達紀錄",
        rSosTitle: "📞 緊急聯絡與支援車撥號",
        rSosDesc: "若遇爆胎、體力不支或迷路，請先停靠路邊安全處再點擊撥打：",
        rCallNow: "立即撥打",
        dayShort: ["D1", "D2", "D3", "D4", "D5"],
        dateShort: ["1/5", "1/6", "1/7", "1/8", "1/9"],
        // Command Mode
        appTitle: "PEACE ROAD 2027 行動指揮系統",
        appSubtitle: "台中 → 基隆陰陽海｜20人車隊＋2部9人座",
        roleRider: "騎車唯讀",
        roleAdmin: "總控權限",
        lblSettings: "設定",
        lblEtaFinish: "預計抵達終點",
        lblCopyReport: "複製 LINE 戰報",
        lblQuickCheckin: "下一站打卡",
        lblRiderNotice: "騎車唯讀模式（點右上角鎖頭解鎖總控）",
        hdrTimeline: "今日行程時間軸與站點管理",
        hdrVans: "雙車調度與一鍵導航（2部9人座）",
        hdrIncidents: "突發狀況紀錄",
        lblReportInc: "通報突發狀況",
        hdrContacts: "緊急聯絡簿（一鍵撥號）",
        mobTimeline: "進度時間軸",
        mobVans: "雙車與導航",
        mobIncidents: "狀況與急救",
        leadPrefix: "領騎：",
        breakfastPrefix: "早餐：",
        statusOnTime: "準時行進中",
        statusDelay: (m) => `延誤 ${m} 分鐘`,
        statusAhead: (m) => `超前 ${m} 分鐘`,
        sunsetWarning: "⚠️ 預估抵達時間逼近 1 月日落 (17:20)！請評估由 2 號保母車協助收容疲累隊員或縮短休息時間。",
        btnCheckIn: "打卡",
        btnEditTime: "修改",
        btnAddNote: "＋註記",
        btnEditNote: "改註記",
        btnMaps: "導航",
        btnCopyLineNav: "複製LINE導航",
        lineNavCopied: (name) => `✅ 已複製「${name}」LINE導航，可直接貼上群組！`,
        lineReportCopied: "✅ 已複製當日 LINE 戰報，可直接貼上群組廣播！",
        badgePlanned: "原訂",
        badgeActual: "實抵",
        badgeEst: "預估",
        stayUnit: (m) => `停留 ${m} 分`,
        departLabel: (t) => `預計 ${t} 出發`,
        fieldNoteTitle: "總控現場註記",
        van1Name: "1號 前導支援車（9人座）",
        van1Role: "任務：提前抵達搶停車位、備妥補給物資",
        van2Name: "2號 保母車（9人座）",
        van2Role: "任務：緊跟車隊後方、收容體力不支學生與故障車",
        lblVanTarget: "目標會合站點",
        lblNavShort: "導航",
        lblVan2Riders: "車上收容學生",
        lblVan2Bikes: "載運故障單車",
        unitPerson: "人",
        unitBike: "台",
        vanStatus: {
          moving: "移動中",
          arrived: "已抵達佔位",
          ready: "補給就緒",
          following: "押後跟隨",
          pickup: "路邊收容中"
        },
        noIncidents: "目前無突發狀況，車隊平安行進中 🚴",
        incResolved: "已處理",
        incOpen: "處理中",
        incMarkDone: "標記已處理",
        incTypes: [
          { id: "flat", zh: "🔧 爆胎／機械故障", kr: "🔧 펑크 / 자전거 고장" },
          { id: "tired", zh: "🚐 體力不支上保母車", kr: "🚐 체력 저하 보모차 탑승" },
          { id: "injury", zh: "🩹 擦傷／身體不適", kr: "🩹 찰과상 / 컨디션 저하" },
          { id: "weather", zh: "🌧️ 強風／雨勢警報", kr: "🌧️ 강풍 / 우천 주의" },
          { id: "other", zh: "📢 其他現場回報", kr: "📢 기타 현장 보고" }
        ],
        incModalTitle: "🚨 通報突發狀況",
        incLblType: "狀況類型",
        incLblStop: "發生路段／鄰近站點",
        incLblNote: "補充說明（學生姓名／位置／需求）",
        incPlaceholder: "例：後輪爆胎，2號保母車已停靠路邊換胎...",
        incSubmit: "送出狀況紀錄",
        callBtn: "撥打",
        toastUnlocked: "🔓 已解鎖「總控權限」，可編輯行程與註記",
        toastLocked: "🔒 已切換回「騎車唯讀模式」",
        toastSaved: "✅ 已儲存更新",
        toastAllDone: "🎉 本日所有站點皆已完成打卡！"
      },
      kr: {
        langBtn: "繁體中文",
        // Portal
        pBadge: "타이중 교회 → 지룽 음양해 | 5일 304 km | 20명 대열 + 9인승 2대",
        pTitle: "사용 모드를 선택하세요",
        pSubtitle: "라이더는 왼쪽 모바일 거치대 내비게이션, 총괄 관리자는 오른쪽 지휘 시스템을 선택하세요",
        pRiderTag: "📱 모바일 거치대 전용",
        pRiderTitle: "라이더 전용 내비게이션",
        pRiderDesc: "Day 1~Day 5 초대형 버튼 원터치 전환, 지점별/전체 Google Maps 길안내, 주야간 고대비 및 2호 보모차 호출.",
        pRiderCta: "길안내 화면 시작하기",
        pCmdTag: "🖥️ 총괄 관리자 전용",
        pCmdTitle: "현장 지휘 관리 시스템",
        pCmdDesc: "총괄 PIN 권한 관리, 체크인 ETA 자동 계산 및 일몰 경보, 차량 2대 배차, 현장 공지, 설정 및 LINE 현황 복사.",
        pCmdCta: "총괄 지휘 상황실 입장",
        pFooter: "💡 두 모드는 동일한 일정 데이터와 한/중 설정을 공유하며, 좌측 상단 「🏠」 버튼으로 언제든 전환할 수 있습니다.",
        // Rider Mode
        rTitle: "PEACE ROAD 라이더 내비",
        rSub: "타이중 → 지룽 음양해 | 거치대 전용",
        rSosBtn: "비상",
        rProgressLbl: "금일 진행",
        rFullRouteBtn: "오늘 전체 코스 지도 (Google Maps)",
        rDistPrefix: "총 거리 ",
        rNavBtn: "이 지점으로 길안내 시작",
        rNextBadge: "👉 다음 목표 지점",
        rDoneBadge: "✅ 도착 완료",
        rMarkDone: "도착(다음 지점 도전)",
        rUndoDone: "체크 취소",
        rResetBtn: "↺ 금일 도착 체크 초기화",
        rResetConfirm: "한 번 더 눌러 초기화 확인",
        rResetToast: "✅ 금일 도착 기록이 초기화되었습니다",
        rSosTitle: "📞 비상 연락 및 보모차 통화",
        rSosDesc: "펑크, 체력 저하 또는 길 이탈 시 안전한 곳에 정차 후 통화하세요:",
        rCallNow: "전화 걸기",
        dayShort: ["D1", "D2", "D3", "D4", "D5"],
        dateShort: ["1/5", "1/6", "1/7", "1/8", "1/9"],
        // Command Mode
        appTitle: "PEACE ROAD 2027 현장 지휘 시스템",
        appSubtitle: "타이중 → 지룽 음양해 | 20명 대열 + 9인승 2대",
        roleRider: "라이더 읽기전용",
        roleAdmin: "총괄 관리자",
        lblSettings: "설정",
        lblEtaFinish: "도착 예정 시간",
        lblCopyReport: "LINE 현황 복사",
        lblQuickCheckin: "다음 지점 체크인",
        lblRiderNotice: "라이더 읽기전용 모드 (우상단 자물쇠로 총괄 잠금 해제)",
        hdrTimeline: "금일 일정 타임라인 및 지점 관리",
        hdrVans: "지원차량 2대 배차 및 원클릭 길안내",
        hdrIncidents: "돌발 상황 기록",
        lblReportInc: "상황 보고",
        hdrContacts: "비상 연락망 (원클릭 통화)",
        mobTimeline: "일정 진행",
        mobVans: "차량/길안내",
        mobIncidents: "상황/비상",
        leadPrefix: "리드: ",
        breakfastPrefix: "조식: ",
        statusOnTime: "정시 운행 중",
        statusDelay: (m) => `${m}분 지연`,
        statusAhead: (m) => `${m}분 조기`,
        sunsetWarning: "⚠️ 예상 도착 시간이 1월 일몰(17:20)에 근접합니다! 2호 보모차 탑승 또는 휴식 단축을 검토하세요.",
        btnCheckIn: "체크인",
        btnEditTime: "수정",
        btnAddNote: "+공지",
        btnEditNote: "공지수정",
        btnMaps: "길안내",
        btnCopyLineNav: "LINE 길안내 복사",
        lineNavCopied: (name) => `✅ 「${name}」 LINE 길안내가 복사되었습니다!`,
        lineReportCopied: "✅ 금일 LINE 현황 보고가 복사되었습니다!",
        badgePlanned: "예정",
        badgeActual: "도착",
        badgeEst: "예상",
        stayUnit: (m) => `${m}분 휴식`,
        departLabel: (t) => `${t} 출발 예정`,
        fieldNoteTitle: "총괄 현장 공지",
        van1Name: "1호 선도 지원차 (9인승)",
        van1Role: "임무: 선착 주차 확보 및 보급품(바나나/초콜릿/음료) 준비",
        van2Name: "2호 보모차 (9인승)",
        van2Role: "임무: 대열 후미 밀착, 체력 저하 학생 및 고장 자전거 탑승",
        lblVanTarget: "목표 합류 지점",
        lblNavShort: "길안내",
        lblVan2Riders: "차량 탑승 학생",
        lblVan2Bikes: "적재 고장 자전거",
        unitPerson: "명",
        unitBike: "대",
        vanStatus: {
          moving: "이동 중",
          arrived: "도착/주차완료",
          ready: "보급 준비완료",
          following: "후미 밀착 중",
          pickup: "학생 탑승 중"
        },
        noIncidents: "현재 돌발 상황 없음, 안전하게 라이딩 중 🚴",
        incResolved: "처리완료",
        incOpen: "처리 중",
        incMarkDone: "완료 표시",
        incTypes: [
          { id: "flat", zh: "🔧 爆胎／機械故障", kr: "🔧 펑크 / 자전거 고장" },
          { id: "tired", zh: "🚐 體力不支上保母車", kr: "🚐 체력 저하 보모차 탑승" },
          { id: "injury", zh: "🩹 擦傷／身體不適", kr: "🩹 찰과상 / 컨디션 저하" },
          { id: "weather", zh: "🌧️ 強風／雨勢警報", kr: "🌧️ 강풍 / 우천 주의" },
          { id: "other", zh: "📢 其他現場回報", kr: "📢 기타 현장 보고" }
        ],
        incModalTitle: "🚨 돌발 상황 보고",
        incLblType: "상황 유형",
        incLblStop: "발생 구간 / 인근 지점",
        incLblNote: "상세 내용 (학생 이름 / 위치 / 요청사항)",
        incPlaceholder: "예: 뒷바퀴 펑크, 2호 보모차 갓길 정차 후 정비 중...",
        incSubmit: "상황 기록 저장",
        callBtn: "통화",
        toastUnlocked: "🔓 총괄 관리자 권한이 잠금 해제되었습니다.",
        toastLocked: "🔒 라이더 읽기전용 모드로 전환되었습니다.",
        toastSaved: "✅ 저장되었습니다.",
        toastAllDone: "🎉 금일 모든 지점 체크인이 완료되었습니다!"
      }
    };

    
let riderResetArmed = false;
    let activeCheckInStopId = null;
    let activeNoteStopId = null;
    let selectedIncType = "flat";
    let activeSettingsTab = "logistics";
    let activeLogisticsIdx = 1; // 預設開啟 1/5 (Day 1)

    function t(key) {
      return I18N[state.lang][key];
    }

    // =========================================================================
    // 4. VIEW SWITCHING (PORTAL <-> RIDER <-> COMMAND)
    // =========================================================================
    function enterView(viewName) {
      state.currentView = viewName;
      riderResetArmed = false;

      document.getElementById("view-portal").classList.toggle("hidden", viewName !== "portal");
      document.getElementById("view-rider").classList.toggle("hidden", viewName !== "rider");
      document.getElementById("view-command").classList.toggle("hidden", viewName !== "command");

      // Only apply dark-cockpit theme when inside Rider view
      if (viewName === "rider" && state.riderDark) {
        document.body.classList.add("dark-cockpit");
      } else {
        document.body.classList.remove("dark-cockpit");
      }

      renderActiveView();
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function renderActiveView() {
      if (!state.routeData.length) return;
      setTimeout(updateSyncBar);
      if (state.currentView === "portal") {
        renderPortal();
      } else if (state.currentView === "rider") {
        renderRider();
      } else {
        renderCommand();
      }
    }

    function toggleLanguage() {
      state.lang = state.lang === "zh" ? "kr" : "zh";
      saveState();
      renderActiveView();
    }

    function selectDay(dayId) {
      state.activeDay = dayId;
      riderResetArmed = false;
      saveState();
      renderActiveView();
      if (state.currentView === "rider") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    // =========================================================================
    // 5. PORTAL RENDERER
    // =========================================================================
    function renderPortal() {
      document.getElementById("p-btn-lang").textContent = t("langBtn");
      document.getElementById("p-badge").textContent = t("pBadge");
      document.getElementById("p-title").textContent = t("pTitle");
      document.getElementById("p-subtitle").textContent = t("pSubtitle");
      document.getElementById("p-rider-tag").textContent = t("pRiderTag");
      document.getElementById("p-rider-title").textContent = t("pRiderTitle");
      document.getElementById("p-rider-desc").textContent = t("pRiderDesc");
      document.getElementById("p-rider-cta").textContent = t("pRiderCta");
      document.getElementById("p-cmd-tag").textContent = t("pCmdTag");
      document.getElementById("p-cmd-title").textContent = t("pCmdTitle");
      document.getElementById("p-cmd-desc").textContent = t("pCmdDesc");
      document.getElementById("p-cmd-cta").textContent = t("pCmdCta");
      document.getElementById("p-footer").textContent = t("pFooter");
    }

    // =========================================================================
    // 6. RIDER NAVIGATION MODE RENDERER & LOGIC
    // =========================================================================
    function renderRider() {
      const isZh = state.lang === "zh";
      const dayObj = getActiveDayObj();

      document.body.classList.toggle("dark-cockpit", state.riderDark);
      document.getElementById("r-btn-theme").textContent = state.riderDark ? "🌙" : "☀️";
      document.getElementById("r-title").textContent = t("rTitle");
      document.getElementById("r-sub").textContent = t("rSub");
      document.getElementById("r-btn-lang").textContent = t("langBtn");
      document.getElementById("r-sos-btn").textContent = t("rSosBtn");
      document.getElementById("r-progress-lbl").textContent = t("rProgressLbl");
      document.getElementById("r-full-route-lbl").textContent = t("rFullRouteBtn");
      document.getElementById("r-btn-reset-day").textContent = riderResetArmed ? t("rResetConfirm") : t("rResetBtn");

      // D1 ~ D5 5-column huge buttons
      document.getElementById("r-day-grid").innerHTML = state.routeData.map((d, idx) => {
        const active = d.dayId === state.activeDay;
        return `
          <button onclick="selectDay(${d.dayId})" class="big-btn py-2.5 rounded-2xl border-2 flex flex-col items-center justify-center leading-tight ${
            active
              ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg"
              : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
          }">
            <span class="text-base sm:text-lg font-black">${t("dayShort")[idx]}</span>
            <span class="text-[11px] font-extrabold ${active ? "text-slate-900" : "text-slate-400"}">${t("dateShort")[idx]}</span>
          </button>
        `;
      }).join("");

      const doneCount = dayObj.stops.filter(s => state.riderDoneStops[s.id]).length;
      document.getElementById("r-day-pill").textContent = dayObj.dayLabel;
      document.getElementById("r-day-date").textContent = isZh ? dayObj.dateZh : dayObj.dateKr;
      document.getElementById("r-day-title").textContent = isZh ? dayObj.titleZh : dayObj.titleKr;
      document.getElementById("r-day-meta").textContent = `${t("leadPrefix")}${isZh ? dayObj.leadZh : dayObj.leadKr}｜${t("rDistPrefix")}${dayObj.distance}`;
      document.getElementById("r-day-progress").textContent = `${doneCount} / ${dayObj.stops.length}`;

      renderNotices();

      // 當日總路線地圖
      document.getElementById("r-btn-full-route").href = dayRouteUrl(dayObj);

      // Render stop cards
      const nextIndex = dayObj.stops.findIndex(s => !state.riderDoneStops[s.id]);
      document.getElementById("r-stops-container").innerHTML = dayObj.stops.map((stop, idx) => {
        const isDone = !!state.riderDoneStops[stop.id];
        const isNext = idx === nextIndex;
        const stopType = isZh ? stop.typeZh : stop.typeKr;
        const stopName = isZh ? stop.nameZh : stop.nameKr;
        const stopNote = isZh ? stop.noteZh : stop.noteKr;
        const fieldNote = state.stopNotes[stop.id];
        const navUrl = mapDir(stop);

        const cardStyle = isDone
          ? "cockpit-card cockpit-card-done bg-slate-50 border-emerald-300 opacity-80"
          : isNext
            ? "cockpit-card cockpit-card-next bg-white border-blue-500 ring-4 ring-blue-500/20 shadow-md"
            : "cockpit-card bg-white border-slate-200 shadow-sm";

        const numBg = isDone ? "bg-emerald-600 text-white" : isNext ? "bg-blue-600 text-white" : "bg-slate-800 text-white";
        const navBtnStyle = isDone
          ? "bg-slate-600 hover:bg-slate-700 text-white"
          : isNext
            ? "bg-emerald-500 hover:bg-emerald-600 text-slate-950 shadow-lg"
            : "bg-emerald-600 hover:bg-emerald-700 text-white shadow";

        // Display Admin's yellow field note if present
        const adminNoteHtml = (fieldNote && fieldNote.text) ? `
          <div class="mt-2.5 rounded-2xl bg-amber-100 border-2 border-amber-400 px-3.5 py-2.5 text-amber-950">
            <div class="text-[11px] font-black text-amber-900">📌 ${t("fieldNoteTitle")} (${fieldNote.updatedAt || ""})</div>
            <p class="text-sm font-extrabold mt-0.5 whitespace-pre-wrap">${escapeHtml(noteText(fieldNote))}</p>
          </div>
        ` : "";

        return `
          <article class="rounded-3xl border-2 p-4 ${cardStyle}">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-10 h-10 rounded-2xl ${numBg} text-lg font-black flex items-center justify-center shrink-0">
                  ${isDone ? "✓" : idx + 1}
                </div>
                <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                  <span class="text-xs font-black text-blue-600">${escapeHtml(stopType)}</span>
                  ${stop.stay > 0 ? `<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-black">${t("stayUnit")(stop.stay)}</span>` : ""}
                  ${isNext ? `<span class="px-2 py-0.5 rounded-md bg-blue-600 text-white text-[11px] font-black">${t("rNextBadge")}</span>` : ""}
                  ${isDone ? `<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-black">${t("rDoneBadge")}</span>` : ""}
                </div>
              </div>
              <div class="text-2xl font-black tracking-tight leading-none shrink-0">${stop.planned}</div>
            </div>

            <h3 class="text-xl sm:text-2xl font-black mt-2.5 leading-snug">${escapeHtml(stopName)}</h3>

            <p class="cockpit-note mt-2 text-sm font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 leading-relaxed">
              ${escapeHtml(stopNote)}
            </p>

            ${adminNoteHtml}

            ${legLink(stop, "big-btn mt-3 w-full py-3 rounded-2xl border-2 border-yellow-300 bg-yellow-100 text-red-600 text-base sm:text-lg font-black flex items-center justify-center")}

            <div class="mt-3.5 flex items-stretch gap-2">
              ${idx === 0 ? "" : `<a href="${navUrl}" target="_blank" rel="noopener noreferrer" class="big-btn flex-[3] min-w-0 py-4 px-1.5 rounded-2xl ${navBtnStyle} text-base sm:text-lg font-black flex items-center justify-center gap-1 text-center break-keep">
                <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <span>${t("rNavBtn")}</span>
              </a>`}
              <button onclick="toggleRiderStopDone('${stop.id}')" class="big-btn px-1.5 py-2.5 rounded-2xl border-2 text-sm font-black flex flex-col items-center justify-center text-center min-w-0 ${idx === 0 ? "flex-1" : "flex-[2]"} ${
                isDone
                  ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                  : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
              }">
                <span><span class="mr-1">${isDone ? "↩" : "✓"}</span>${isDone ? t("rUndoDone") : t("rMarkDone").split("(")[0]}</span>
                ${isDone ? "" : `<span>(${t("rMarkDone").split("(")[1]}</span>`}
              </button>
            </div>
          </article>
        `;
      }).join("");
    }

    function toggleRiderStopDone(stopId) {
      if (state.riderDoneStops[stopId]) delete state.riderDoneStops[stopId];
      else state.riderDoneStops[stopId] = true;
      saveState();
      renderRider();
    }

    function toggleRiderTheme() {
      state.riderDark = !state.riderDark;
      saveState();
      renderRider();
    }

    function handleRiderResetDay() {
      if (!riderResetArmed) {
        riderResetArmed = true;
        renderRider();
        setTimeout(() => { riderResetArmed = false; if (state.currentView === "rider") renderRider(); }, 3500);
        return;
      }
      const dayObj = getActiveDayObj();
      dayObj.stops.forEach(s => delete state.riderDoneStops[s.id]);
      riderResetArmed = false;
      saveState();
      renderRider();
      showToast(t("rResetToast"));
    }

    function openSosModal() {
      const isZh = state.lang === "zh";
      document.getElementById("r-sos-title").textContent = t("rSosTitle");
      document.getElementById("r-sos-desc").textContent = t("rSosDesc");
      document.getElementById("r-sos-list").innerHTML = state.contacts.map(c => `
        <a href="tel:${encodeURIComponent(c.phone)}" class="big-btn flex items-center justify-between gap-3 p-4 rounded-2xl border-2 ${
          c.urgent ? "bg-rose-50 border-rose-300" : "bg-slate-50 border-slate-200"
        }">
          <div class="min-w-0">
            <div class="text-sm font-black ${c.urgent ? "text-rose-800" : "text-slate-900"} truncate">${escapeHtml(isZh ? c.nameZh : c.nameKr)}</div>
            <div class="text-sm font-mono font-bold text-slate-500 mt-0.5">${escapeHtml(c.phone)}</div>
          </div>
          <span class="px-4 py-2.5 rounded-xl ${c.urgent ? "bg-rose-600" : "bg-blue-600"} text-white text-xs font-black shrink-0 shadow">
            📞 ${t("rCallNow")}
          </span>
        </a>
      `).join("");
      openModal("modal-sos");
    }

    // =========================================================================
    // 7. TIME & SCHEDULE RECALCULATION ENGINE
    // =========================================================================
    function toMins(hhmm) {
      if (!hhmm || !hhmm.includes(":")) return 0;
      const [h, m] = hhmm.split(":").map(Number);
      return h * 60 + m;
    }

    function toHHMM(totalMins) {
      let m = ((totalMins % 1440) + 1440) % 1440;
      const h = Math.floor(m / 60);
      const min = m % 60;
      return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
    }

    function getNowHHMM() {
      const d = new Date();
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    }

    // 地圖：座標依路線文件標定，一律用單車模式
    const mapPoint = s => `${s.lat},${s.lng}`;
    const mapDir = s => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapPoint(s))}&travelmode=bicycling`;
    const safeUrl = u => /^https:\/\//.test(u || "") ? u : "";
    const legLink = (s, cls) => safeUrl(s.legUrl) ? `<a href="${escapeHtml(s.legUrl)}" target="_blank" rel="noopener noreferrer" class="${cls}">🗺️ ${state.lang === "kr" ? "이 구간 코스 지도" : "本段路線圖（上一站 → 本站）"}</a>` : "";
    function dayRouteUrl(dayObj) {
      if (safeUrl(dayObj.routeUrl)) return dayObj.routeUrl;
      const list = dayObj.stops.slice(0, dayObj.cycleStopCount || dayObj.stops.length);
      const waypoints = list.slice(1, -1).map(mapPoint).join("|");
      return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(mapPoint(list[0]))}&destination=${encodeURIComponent(mapPoint(list[list.length - 1]))}${waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : ""}&travelmode=bicycling`;
    }

    function getActiveDayObj() {
      return state.routeData.find(d => d.dayId === state.activeDay) || state.routeData[0];
    }

    function computeDaySchedule(dayObj) {
      let currentDelay = 0;
      let lastCheckedIdx = -1;

      const computedStops = dayObj.stops.map((stop, idx) => {
        const plannedMins = toMins(stop.planned);
        const actual = state.checkIns[stop.id];
        let displayMins = plannedMins + currentDelay;
        let isDone = false;

        if (actual) {
          displayMins = toMins(actual);
          currentDelay = displayMins - plannedMins;
          isDone = true;
          lastCheckedIdx = idx;
        }

        const departMins = displayMins + (Number(stop.stay) || 0);
        return {
          ...stop,
          isDone,
          actualTime: actual || null,
          displayTime: toHHMM(displayMins),
          displayMins,
          departTime: toHHMM(departMins),
          delayAtStop: displayMins - plannedMins
        };
      });

      const nextIdx = lastCheckedIdx + 1 < computedStops.length ? lastCheckedIdx + 1 : -1;
      const finalStop = computedStops[computedStops.length - 1];
      const sunsetRisk = finalStop && finalStop.displayMins >= toMins("17:00");

      return {
        stops: computedStops,
        delayMins: currentDelay,
        doneCount: computedStops.filter(s => s.isDone).length,
        nextIdx,
        finalEta: finalStop ? finalStop.displayTime : "--:--",
        sunsetRisk
      };
    }

    // =========================================================================
    // 8. COMMAND MODE RENDERER & INTERACTIONS
    // =========================================================================
    function renderCommand() {
      const isAdmin = state.role === "admin";
      const isZh = state.lang === "zh";
      const dayObj = getActiveDayObj();
      const sch = computeDaySchedule(dayObj);

      document.getElementById("c-app-title").textContent = t("appTitle");
      document.getElementById("c-app-subtitle").textContent = t("appSubtitle");
      document.getElementById("c-btn-lang-toggle").textContent = t("langBtn");
      document.getElementById("c-lbl-settings").textContent = t("lblSettings");
      document.getElementById("c-lbl-eta-finish").textContent = t("lblEtaFinish");
      document.getElementById("c-lbl-copy-report").textContent = t("lblCopyReport");
      document.getElementById("c-lbl-quick-checkin").textContent = t("lblQuickCheckin");
      document.getElementById("c-lbl-rider-notice").textContent = t("lblRiderNotice");
      document.getElementById("c-hdr-timeline").innerHTML = `<span>📍</span><span>${t("hdrTimeline")}</span>`;
      document.getElementById("c-hdr-vans").innerHTML = `<span>🚐</span><span>${t("hdrVans")}</span>`;
      document.getElementById("c-hdr-incidents").innerHTML = `<span>🚨</span><span>${t("hdrIncidents")}</span>`;
      document.getElementById("c-lbl-report-inc").textContent = t("lblReportInc");
      document.getElementById("c-hdr-contacts").innerHTML = `<span>📞</span><span>${t("hdrContacts")}</span>`;
      document.getElementById("c-mob-lbl-timeline").textContent = t("mobTimeline");
      document.getElementById("c-mob-lbl-vans").textContent = t("mobVans");
      document.getElementById("c-mob-lbl-incidents").textContent = t("mobIncidents");

      const roleBtn = document.getElementById("c-btn-role-toggle");
      const roleIcon = document.getElementById("c-role-icon");
      const roleLabel = document.getElementById("c-role-label");
      if (isAdmin) {
        roleBtn.className = "tap-btn px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border shadow-sm bg-amber-400 text-slate-900 border-amber-300";
        roleIcon.textContent = "🔓";
        roleLabel.textContent = t("roleAdmin");
      } else {
        roleBtn.className = "tap-btn px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border shadow-sm bg-slate-800 text-slate-200 border-slate-600";
        roleIcon.textContent = "🔒";
        roleLabel.textContent = t("roleRider");
      }

      document.getElementById("c-btn-open-settings").classList.toggle("hidden", !isAdmin);
      document.getElementById("c-btn-copy-line-report").classList.toggle("hidden", !isAdmin);
      document.getElementById("c-btn-quick-checkin").classList.toggle("hidden", !isAdmin);
      document.getElementById("c-btn-report-incident").classList.toggle("hidden", !isAdmin);
      document.getElementById("c-rider-readonly-notice").classList.toggle("hidden", isAdmin);

      document.getElementById("c-day-tabs").innerHTML = state.routeData.map(d => {
        const active = d.dayId === state.activeDay;
        const dateStr = isZh ? d.dateZh : d.dateKr;
        return `
          <button onclick="selectDay(${d.dayId})" class="tap-btn px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap border ${
            active
              ? "bg-blue-600 text-white border-blue-500 shadow"
              : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
          }">
            ${d.dayLabel} <span class="font-normal opacity-80">${dateStr}</span>
          </button>
        `;
      }).join("");

      const leadName = isZh ? dayObj.leadZh : dayObj.leadKr;
      const breakfast = isZh ? dayObj.breakfastZh : dayObj.breakfastKr;
      document.getElementById("c-kpi-lead-rider").textContent = `${t("leadPrefix")}${leadName}`;
      document.getElementById("c-kpi-distance").textContent = dayObj.distance;
      document.getElementById("c-day-badge").textContent = dayObj.dayLabel;
      document.getElementById("c-day-date").textContent = isZh ? dayObj.dateZh : dayObj.dateKr;
      document.getElementById("c-day-route-title").textContent = isZh ? dayObj.titleZh : dayObj.titleKr;
      document.getElementById("c-day-meta").textContent = `${t("leadPrefix")}${leadName}｜${t("breakfastPrefix")}${breakfast}`;
      document.getElementById("c-kpi-eta-finish").textContent = sch.finalEta;
      document.getElementById("c-progress-counter").textContent = `${sch.doneCount} / ${sch.stops.length}`;

      const delayPill = document.getElementById("c-delay-pill");
      if (sch.delayMins > 0) {
        delayPill.className = "px-2.5 py-0.5 rounded-lg bg-rose-100 text-rose-800 text-xs font-extrabold";
        delayPill.textContent = t("statusDelay")(sch.delayMins);
      } else if (sch.delayMins < 0) {
        delayPill.className = "px-2.5 py-0.5 rounded-lg bg-blue-100 text-blue-800 text-xs font-extrabold";
        delayPill.textContent = t("statusAhead")(Math.abs(sch.delayMins));
      } else {
        delayPill.className = "px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-extrabold";
        delayPill.textContent = t("statusOnTime");
      }

      const sunsetEl = document.getElementById("c-sunset-banner");
      sunsetEl.textContent = t("sunsetWarning");
      sunsetEl.classList.toggle("hidden", !sch.sunsetRisk);

      const routeBtn = document.getElementById("c-btn-day-route");
      routeBtn.href = dayRouteUrl(dayObj);
      routeBtn.textContent = `🗺️ ${t("rFullRouteBtn")}`;

      renderCmdTimeline(dayObj, sch, isAdmin);
      renderCmdVans(dayObj, isAdmin);
      renderCmdIncidents(isAdmin);
      renderCmdContacts();
      renderNotices();
      applyMobileTabVisibility();
    }

    function renderCmdTimeline(dayObj, sch, isAdmin) {
      const isZh = state.lang === "zh";
      document.getElementById("c-timeline-list").innerHTML = sch.stops.map((stop, idx) => {
        const isDone = stop.isDone;
        const isNext = idx === sch.nextIdx;
        const stopType = isZh ? stop.typeZh : stop.typeKr;
        const stopName = isZh ? stop.nameZh : stop.nameKr;
        const stopNote = isZh ? stop.noteZh : stop.noteKr;
        const fieldNote = state.stopNotes[stop.id];
        const mapUrl = mapDir(stop);

        const cardBorder = isDone
          ? "border-emerald-300 bg-emerald-50/40"
          : isNext
            ? "border-blue-500 ring-2 ring-blue-100 bg-white"
            : "border-slate-200 bg-white";

        const badgeColor = isDone
          ? "bg-emerald-600 text-white"
          : isNext
            ? "bg-blue-600 text-white"
            : "bg-slate-200 text-slate-700";

        const timeLabel = isDone ? t("badgeActual") : (sch.delayMins !== 0 ? t("badgeEst") : t("badgePlanned"));
        const timeColor = isDone ? "text-emerald-700" : (sch.delayMins > 0 ? "text-rose-600" : "text-slate-900");

        const fieldNoteHtml = (fieldNote && fieldNote.text) ? `
          <div class="mt-2.5 rounded-xl bg-amber-50 border border-amber-300 p-2.5 shadow-sm">
            <div class="flex items-center justify-between gap-2 mb-0.5">
              <span class="text-[11px] font-extrabold text-amber-900">📌 ${t("fieldNoteTitle")}</span>
              <span class="text-[10px] font-bold text-amber-700">${fieldNote.updatedAt || ""}</span>
            </div>
            <p class="text-xs sm:text-sm font-bold text-amber-950 whitespace-pre-wrap leading-relaxed">${escapeHtml(noteText(fieldNote))}</p>
          </div>
        ` : "";

        const actionsHtml = isAdmin ? `
          <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 mt-3">
            <button onclick="openCheckInModal('${stop.id}')" class="tap-btn sm:flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 ${
              isDone
                ? "bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                : isNext
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                  : "bg-slate-800 text-white hover:bg-slate-700"
            }">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
              ${isDone ? t("btnEditTime") : t("btnCheckIn")}
            </button>
            <button onclick="openTimeModal('${stop.id}')" class="tap-btn py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white">🕒 改時間</button>
            <button onclick="openNoteModal('${stop.id}')" class="tap-btn py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1 border ${
              fieldNote && fieldNote.text
                ? "bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200"
                : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
            }">
              <span>✏️</span>
              <span>${fieldNote && fieldNote.text ? t("btnEditNote") : t("btnAddNote")}</span>
            </button>
            <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="tap-btn py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              ${t("btnMaps")}
            </a>
            <button onclick="copyStopLineNav('${stop.id}')" class="tap-btn py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1 shadow-sm">
              <span>📋</span>
              <span>${t("btnCopyLineNav")}</span>
            </button>
          </div>
        ` : `
          <div class="mt-3">
            <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="tap-btn w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Google Maps ${t("btnMaps")}
            </a>
          </div>
        `;

        return `
          <div class="rounded-2xl border ${cardBorder} p-3.5 sm:p-4 shadow-sm transition-all">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-start gap-2.5 min-w-0">
                <div class="w-7 h-7 rounded-xl ${badgeColor} text-xs font-black flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</div>
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="text-[11px] font-extrabold text-blue-700">${escapeHtml(stopType)}</span>
                    ${stop.stay > 0 ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">${t("stayUnit")(stop.stay)}</span>` : ""}
                  </div>
                  <h4 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug mt-0.5">${escapeHtml(stopName)}</h4>
                </div>
              </div>

              <div class="text-right shrink-0">
                <div class="text-[10px] font-bold text-slate-400">${timeLabel}</div>
                <div class="text-base sm:text-lg font-black ${timeColor} leading-tight">${stop.displayTime}</div>
                ${stop.stay > 0 ? `<div class="text-[10px] font-semibold text-slate-500">${t("departLabel")(stop.departTime)}</div>` : ""}
              </div>
            </div>

            <p class="mt-2 text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100 leading-relaxed">${escapeHtml(stopNote)}</p>
            ${fieldNoteHtml}
            ${legLink(stop, "tap-btn mt-2 w-full py-2.5 rounded-xl border border-yellow-300 bg-yellow-100 text-red-600 text-xs font-extrabold flex items-center justify-center")}
            ${actionsHtml}
          </div>
        `;
      }).join("");
    }

    function renderCmdVans(dayObj, isAdmin) {
      const isZh = state.lang === "zh";
      document.getElementById("c-van1-title").textContent = t("van1Name");
      document.getElementById("c-van1-role").textContent = t("van1Role");
      document.getElementById("c-van2-title").textContent = t("van2Name");
      document.getElementById("c-van2-role").textContent = t("van2Role");
      document.getElementById("c-lbl-van1-target").textContent = t("lblVanTarget");
      document.getElementById("c-lbl-van2-target").textContent = t("lblVanTarget");
      document.getElementById("c-lbl-van2-riders").textContent = t("lblVan2Riders");
      document.getElementById("c-lbl-van2-bikes").textContent = t("lblVan2Bikes");
      document.querySelectorAll(".c-lbl-nav-short").forEach(el => el.textContent = t("lblNavShort"));
      document.querySelectorAll(".c-lbl-unit-person").forEach(el => el.textContent = t("unitPerson"));
      document.querySelectorAll(".c-lbl-unit-bike").forEach(el => el.textContent = t("unitBike"));

      const optionsHtml = dayObj.stops.map((s, idx) =>
        `<option value="${s.id}">${idx + 1}. ${escapeHtml(isZh ? s.nameZh : s.nameKr)}</option>`
      ).join("");

      const v1Sel = document.getElementById("c-van1-stop-select");
      const v2Sel = document.getElementById("c-van2-stop-select");
      v1Sel.innerHTML = optionsHtml;
      v2Sel.innerHTML = optionsHtml;

      if (!dayObj.stops.some(s => s.id === state.vans.van1.stopId)) {
        state.vans.van1.stopId = dayObj.stops[Math.min(1, dayObj.stops.length - 1)].id;
      }
      if (!dayObj.stops.some(s => s.id === state.vans.van2.stopId)) {
        state.vans.van2.stopId = dayObj.stops[Math.min(1, dayObj.stops.length - 1)].id;
      }
      v1Sel.value = state.vans.van1.stopId;
      v2Sel.value = state.vans.van2.stopId;
      v1Sel.disabled = !isAdmin;
      v2Sel.disabled = !isAdmin;

      document.getElementById("c-van1-status-badge").textContent = t("vanStatus")[state.vans.van1.status] || state.vans.van1.status;
      document.getElementById("c-van2-status-badge").textContent = t("vanStatus")[state.vans.van2.status] || state.vans.van2.status;
      document.getElementById("c-van2-riders-count").textContent = state.vans.van2.riders;
      document.getElementById("c-van2-bikes-count").textContent = state.vans.van2.bikes;

      document.getElementById("c-van1-admin-controls").classList.toggle("hidden", !isAdmin);
      document.getElementById("c-van2-admin-controls").classList.toggle("hidden", !isAdmin);
      document.querySelectorAll(".c-van2-counter-btns").forEach(el => el.classList.toggle("hidden", !isAdmin));

      document.querySelectorAll(".c-van1-st-btn").forEach(btn => {
        const st = btn.getAttribute("data-st");
        btn.textContent = t("vanStatus")[st];
        const active = state.vans.van1.status === st;
        btn.className = `c-van1-st-btn tap-btn py-2 rounded-xl text-xs font-bold border ${
          active ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
        }`;
      });
      document.querySelectorAll(".c-van2-st-btn").forEach(btn => {
        const st = btn.getAttribute("data-st");
        btn.textContent = t("vanStatus")[st];
        const active = state.vans.van2.status === st;
        btn.className = `c-van2-st-btn tap-btn py-2 rounded-xl text-xs font-bold border ${
          active ? "bg-amber-600 text-white border-amber-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
        }`;
      });
    }

    function renderCmdIncidents(isAdmin) {
      const isZh = state.lang === "zh";
      const listEl = document.getElementById("c-incident-list");
      const dayIncs = state.incidents.filter(i => i.dayId === state.activeDay);
      const openCount = dayIncs.filter(i => !i.resolved).length;

      const mobBadge = document.getElementById("c-mob-inc-badge");
      if (openCount > 0) {
        mobBadge.textContent = openCount;
        mobBadge.classList.remove("hidden");
      } else {
        mobBadge.classList.add("hidden");
      }

      if (!dayIncs.length) {
        listEl.innerHTML = `<div class="text-xs text-slate-400 text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">${t("noIncidents")}</div>`;
        return;
      }

      listEl.innerHTML = dayIncs.map(inc => {
        const typeObj = t("incTypes").find(x => x.id === inc.type) || t("incTypes")[4];
        const typeLbl = isZh ? typeObj.zh : typeObj.kr;
        return `
          <div class="rounded-xl border p-3 ${inc.resolved ? "bg-slate-50 border-slate-200 opacity-75" : "bg-rose-50/70 border-rose-200"}">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex items-center gap-1.5">
                  <span class="text-xs font-extrabold ${inc.resolved ? "text-slate-600 line-through" : "text-rose-800"}">${typeLbl}</span>
                  <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${inc.resolved ? "bg-emerald-100 text-emerald-800" : "bg-rose-200 text-rose-900"}">${inc.resolved ? t("incResolved") : t("incOpen")}</span>
                </div>
                <div class="text-[11px] font-semibold text-slate-500 mt-0.5">${inc.time}｜${escapeHtml(inc.stopName)}</div>
                ${inc.note ? `<p class="text-xs text-slate-800 mt-1 font-medium">${escapeHtml(inc.note)}</p>` : ""}
              </div>
              ${isAdmin ? `
                <div class="flex flex-col gap-1 shrink-0">
                  <button onclick="toggleIncidentResolved('${inc.id}')" class="tap-btn px-2 py-1 rounded-lg text-[10px] font-extrabold ${inc.resolved ? "bg-slate-200 text-slate-600" : "bg-emerald-600 text-white"}">
                    ${inc.resolved ? "↩" : t("incMarkDone")}
                  </button>
                  <button onclick="deleteIncident('${inc.id}')" class="tap-btn px-2 py-1 rounded-lg text-[10px] font-bold bg-white border border-slate-200 text-slate-400 hover:text-rose-600">✕</button>
                </div>
              ` : ""}
            </div>
          </div>
        `;
      }).join("");
    }

    function renderCmdContacts() {
      const isZh = state.lang === "zh";
      document.getElementById("c-contacts-list").innerHTML = state.contacts.map(c => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border ${c.urgent ? "bg-rose-50 border-rose-200" : "bg-slate-50 border-slate-200"}">
          <div class="min-w-0">
            <div class="text-xs font-extrabold ${c.urgent ? "text-rose-800" : "text-slate-800"} truncate">${escapeHtml(isZh ? c.nameZh : c.nameKr)}</div>
            <div class="text-xs font-mono font-bold text-slate-500">${escapeHtml(c.phone)}</div>
          </div>
          <a href="tel:${encodeURIComponent(c.phone)}" class="tap-btn px-3 py-2 rounded-xl ${c.urgent ? "bg-rose-600 hover:bg-rose-700" : "bg-blue-600 hover:bg-blue-700"} text-white text-xs font-extrabold shrink-0 shadow-sm">
            📞 ${t("callBtn")}
          </a>
        </div>
      `).join("");
    }

    function handleRoleClick() {
      if (state.role === "admin") {
        state.role = "rider";
        if (!queue.length) sessionStorage.removeItem(K.pin);
        saveState();
        renderCommand();
        showToast(t("toastLocked"));
      } else {
        document.getElementById("pin-input").value = "";
        document.getElementById("pin-error").classList.add("hidden");
        openModal("modal-pin");
        setTimeout(() => document.getElementById("pin-input").focus(), 100);
      }
    }


    function switchMobileTab(tab) {
      state.mobileTab = tab;
      applyMobileTabVisibility();
    }

    function applyMobileTabVisibility() {
      const isDesktop = window.innerWidth >= 1024;
      const pTime = document.getElementById("c-panel-timeline");
      const pVans = document.getElementById("c-panel-vans");
      const pInc = document.getElementById("c-panel-incidents");
      if (!pTime || !pVans || !pInc) return;

      if (isDesktop) {
        pTime.classList.remove("hidden");
        pVans.classList.remove("hidden");
        pInc.classList.remove("hidden");
        return;
      }

      pTime.classList.toggle("hidden", state.mobileTab !== "timeline");
      pVans.classList.toggle("hidden", state.mobileTab !== "vans");
      pInc.classList.toggle("hidden", state.mobileTab !== "incidents");

      ["timeline", "vans", "incidents"].forEach(k => {
        const btn = document.getElementById(`c-mob-tab-${k}`);
        if (!btn) return;
        if (state.mobileTab === k) {
          btn.classList.add("text-blue-600", "font-extrabold");
          btn.classList.remove("text-slate-500", "font-bold");
        } else {
          btn.classList.remove("text-blue-600", "font-extrabold");
          btn.classList.add("text-slate-500", "font-bold");
        }
      });
    }

    window.addEventListener("resize", () => {
      if (state.currentView === "command") applyMobileTabVisibility();
    });

    function openNextCheckIn() {
      const dayObj = getActiveDayObj();
      const sch = computeDaySchedule(dayObj);
      if (sch.nextIdx === -1) { showToast(t("toastAllDone")); return; }
      openCheckInModal(sch.stops[sch.nextIdx].id);
    }

    function openCheckInModal(stopId) {
      if (state.role !== "admin") return;
      const dayObj = getActiveDayObj();
      const stop = dayObj.stops.find(s => s.id === stopId);
      if (!stop) return;
      activeCheckInStopId = stopId;
      const isZh = state.lang === "zh";
      document.getElementById("ci-stop-type").textContent = isZh ? stop.typeZh : stop.typeKr;
      document.getElementById("ci-stop-name").textContent = isZh ? stop.nameZh : stop.nameKr;
      document.getElementById("ci-planned-time").textContent = stop.planned;
      document.getElementById("ci-time-input").value = state.checkIns[stopId] || stop.planned;
      openModal("modal-checkin");
    }

    function setCheckInNow() { document.getElementById("ci-time-input").value = getNowHHMM(); }

    function setCheckInOffset(offsetMins) {
      const stop = getActiveDayObj().stops.find(s => s.id === activeCheckInStopId);
      if (!stop) return;
      document.getElementById("ci-time-input").value = toHHMM(toMins(stop.planned) + offsetMins);
    }

    function saveStopCheckIn() {
      if (!activeCheckInStopId) return;
      const val = document.getElementById("ci-time-input").value;
      if (!val) return;
      state.checkIns[activeCheckInStopId] = val;
      saveState(); closeModal("modal-checkin"); renderCommand(); showToast(t("toastSaved"));
    }

    function clearStopCheckIn() {
      if (!activeCheckInStopId) return;
      delete state.checkIns[activeCheckInStopId];
      saveState(); closeModal("modal-checkin"); renderCommand(); showToast(t("toastSaved"));
    }

    function openNoteModal(stopId) {
      if (state.role !== "admin") return;
      const stop = getActiveDayObj().stops.find(s => s.id === stopId);
      if (!stop) return;
      activeNoteStopId = stopId;
      const isZh = state.lang === "zh";
      document.getElementById("note-stop-name").textContent = isZh ? stop.nameZh : stop.nameKr;
      document.getElementById("note-fixed-text").textContent = isZh ? stop.noteZh : stop.noteKr;
      document.getElementById("note-textarea").value = (state.stopNotes[stopId] && state.stopNotes[stopId].text) || "";
      openModal("modal-note");
      setTimeout(() => document.getElementById("note-textarea").focus(), 100);
    }

    function saveStopNote() {
      if (!activeNoteStopId) return;
      const txt = document.getElementById("note-textarea").value.trim();
      if (txt) state.stopNotes[activeNoteStopId] = { text: txt, updatedAt: getNowHHMM() };
      else delete state.stopNotes[activeNoteStopId];
      saveState(); closeModal("modal-note"); renderCommand(); showToast(t("toastSaved"));
    }

    function clearStopNote() {
      if (!activeNoteStopId) return;
      delete state.stopNotes[activeNoteStopId];
      saveState(); closeModal("modal-note"); renderCommand(); showToast(t("toastSaved"));
    }

    function updateVanStop(vanKey, stopId) {
      if (state.role !== "admin") return;
      state.vans[vanKey].stopId = stopId;
      saveState(); renderCommand();
    }

    function setVanStatus(vanKey, status) {
      if (state.role !== "admin") return;
      state.vans[vanKey].status = status;
      saveState(); renderCommand();
    }

    function adjustVan2Counter(field, delta) {
      if (state.role !== "admin") return;
      state.vans.van2[field] = Math.max(0, (state.vans.van2[field] || 0) + delta);
      saveState(); renderCommand();
    }

    function navigateVan(vanKey) {
      const dayObj = getActiveDayObj();
      const stop = dayObj.stops.find(s => s.id === state.vans[vanKey].stopId) || dayObj.stops[0];
      if (!stop) return;
      window.open(mapDir(stop), "_blank", "noopener,noreferrer");
    }

    function openIncidentModal() {
      if (state.role !== "admin") return;
      const isZh = state.lang === "zh";
      const dayObj = getActiveDayObj();
      document.getElementById("inc-modal-title").textContent = t("incModalTitle");
      document.getElementById("inc-lbl-type").textContent = t("incLblType");
      document.getElementById("inc-lbl-stop").textContent = t("incLblStop");
      document.getElementById("inc-lbl-note").textContent = t("incLblNote");
      document.getElementById("inc-note-input").placeholder = t("incPlaceholder");
      document.getElementById("inc-btn-submit").textContent = t("incSubmit");
      document.getElementById("inc-note-input").value = "";

      document.getElementById("inc-stop-select").innerHTML = dayObj.stops.map((s, idx) =>
        `<option value="${escapeHtml(isZh ? s.nameZh : s.nameKr)}">${idx + 1}. ${escapeHtml(isZh ? s.nameZh : s.nameKr)}</option>`
      ).join("");

      selectedIncType = "flat";
      renderIncTypeButtons();
      openModal("modal-incident");
    }

    function renderIncTypeButtons() {
      const isZh = state.lang === "zh";
      document.getElementById("inc-type-grid").innerHTML = t("incTypes").map(tp => {
        const active = selectedIncType === tp.id;
        return `
          <button type="button" onclick="selectIncType('${tp.id}')" class="tap-btn py-2.5 px-2.5 rounded-xl text-xs font-extrabold border text-left ${
            active ? "bg-rose-600 text-white border-rose-600" : "bg-slate-50 text-slate-700 border-slate-200"
          }">${isZh ? tp.zh : tp.kr}</button>
        `;
      }).join("");
    }

    function selectIncType(id) { selectedIncType = id; renderIncTypeButtons(); }

    function submitIncident() {
      const stopName = document.getElementById("inc-stop-select").value;
      const note = document.getElementById("inc-note-input").value.trim();
      state.incidents.unshift({
        id: "inc_" + Date.now(),
        dayId: state.activeDay,
        type: selectedIncType,
        stopName,
        note,
        time: getNowHHMM(),
        resolved: false
      });
      saveState(); closeModal("modal-incident"); renderCommand(); showToast(t("toastSaved"));
    }

    function toggleIncidentResolved(id) {
      if (state.role !== "admin") return;
      const item = state.incidents.find(i => i.id === id);
      if (item) item.resolved = !item.resolved;
      saveState(); renderCommand();
    }

    function deleteIncident(id) {
      if (state.role !== "admin") return;
      state.incidents = state.incidents.filter(i => i.id !== id);
      saveState(); renderCommand();
    }

    function copyStopLineNav(stopId) {
      const dayObj = getActiveDayObj();
      const sch = computeDaySchedule(dayObj);
      const idx = sch.stops.findIndex(s => s.id === stopId);
      const stop = sch.stops[idx];
      if (!stop) return;

      const isZh = state.lang === "zh";
      const stopName = isZh ? stop.nameZh : stop.nameKr;
      const stopType = isZh ? stop.typeZh : stop.typeKr;
      const stopNote = isZh ? stop.noteZh : stop.noteKr;
      const leadName = isZh ? dayObj.leadZh : dayObj.leadKr;
      const fieldNote = state.stopNotes[stop.id];
      const navUrl = mapDir(stop);

      const lines = [];
      if (isZh) {
        lines.push(`📍【PEACE ROAD 導航指引】${dayObj.dayLabel} (${dayObj.dateZh})`);
        lines.push(`🏁 第 ${idx + 1} 站｜${stopType}：${stopName}`);
        lines.push(`🚴 領騎：${leadName}`);
        lines.push(`⏰ 預計時間：${stop.displayTime}${stop.stay > 0 ? `（停留 ${stop.stay} 分 → ${stop.departTime} 出發）` : ""}`);
        lines.push(`🧭 GPS 座標：${stop.lat}, ${stop.lng}`);
        if (stopNote) lines.push(`📝 說明：${stopNote}`);
        if (fieldNote && fieldNote.text) lines.push(`📌 總控現場註記：${noteText(fieldNote)} (${fieldNote.updatedAt})`);
        lines.push(`🗺️ Google Maps 一鍵導航：\n${navUrl}`);
      } else {
        lines.push(`📍 [PEACE ROAD 길안내] ${dayObj.dayLabel} (${dayObj.dateKr})`);
        lines.push(`🏁 ${idx + 1}번 지점 | ${stopType}: ${stopName}`);
        lines.push(`🚴 리드: ${leadName}`);
        lines.push(`⏰ 예상 시간: ${stop.displayTime}${stop.stay > 0 ? ` (${stop.stay}분 휴식 → ${stop.departTime} 출발)` : ""}`);
        lines.push(`🧭 GPS 좌표: ${stop.lat}, ${stop.lng}`);
        if (stopNote) lines.push(`📝 안내: ${stopNote}`);
        if (fieldNote && fieldNote.text) lines.push(`📌 총괄 현장 공지: ${noteText(fieldNote)} (${fieldNote.updatedAt})`);
        lines.push(`🗺️ Google Maps 바로가기:\n${navUrl}`);
      }
      copyTextToClipboard(lines.join("\n"), t("lineNavCopied")(stopName));
    }

    function copyLineReport() {
      const dayObj = getActiveDayObj();
      const sch = computeDaySchedule(dayObj);
      const isZh = state.lang === "zh";
      const v1Stop = dayObj.stops.find(s => s.id === state.vans.van1.stopId) || dayObj.stops[0];
      const v2Stop = dayObj.stops.find(s => s.id === state.vans.van2.stopId) || dayObj.stops[0];
      const v1Status = t("vanStatus")[state.vans.van1.status] || state.vans.van1.status;
      const v2Status = t("vanStatus")[state.vans.van2.status] || state.vans.van2.status;
      const dayNotes = dayObj.stops.filter(s => state.stopNotes[s.id] && state.stopNotes[s.id].text);
      const openIncs = state.incidents.filter(i => i.dayId === dayObj.dayId && !i.resolved);

      const lines = [];
      if (isZh) {
        lines.push(`🚴【PEACE ROAD 2027 即時戰報】${dayObj.dayLabel} (${dayObj.dateZh})`);
        lines.push(`📍 路線：${dayObj.titleZh}`);
        lines.push(`🚩 領騎：${dayObj.leadZh}｜進度：${sch.doneCount}/${sch.stops.length} 站`);
        lines.push(`⏱️ 狀態：${sch.delayMins > 0 ? `延誤 ${sch.delayMins} 分` : sch.delayMins < 0 ? `超前 ${Math.abs(sch.delayMins)} 分` : "準時"}｜預計抵終點：${sch.finalEta}`);
        lines.push(`🚐 1號前導車：${v1Status} → ${v1Stop.nameZh}`);
        lines.push(`🚐 2號保母車：${v2Status} → ${v2Stop.nameZh}（收容學生 ${state.vans.van2.riders} 人／故障車 ${state.vans.van2.bikes} 台）`);
        if (dayNotes.length) {
          lines.push(`\n📌 總控現場註記：`);
          dayNotes.forEach(s => lines.push(`• ${s.nameZh}：${state.stopNotes[s.id].text}`));
        }
        if (openIncs.length) {
          lines.push(`\n🚨 處理中狀況：`);
          openIncs.forEach(i => lines.push(`• [${i.time}] ${i.stopName} - ${i.note || i.type}`));
        }
      } else {
        lines.push(`🚴 [PEACE ROAD 2027 실시간 현황] ${dayObj.dayLabel} (${dayObj.dateKr})`);
        lines.push(`📍 코스: ${dayObj.titleKr}`);
        lines.push(`🚩 리드: ${dayObj.leadKr} | 진행: ${sch.doneCount}/${sch.stops.length} 지점`);
        lines.push(`⏱️ 상태: ${sch.delayMins > 0 ? `${sch.delayMins}분 지연` : sch.delayMins < 0 ? `${Math.abs(sch.delayMins)}분 조기` : "정시"} | 도착 예정: ${sch.finalEta}`);
        lines.push(`🚐 1호 선도차: ${v1Status} → ${v1Stop.nameKr}`);
        lines.push(`🚐 2호 보모차: ${v2Status} → ${v2Stop.nameKr} (탑승 학생 ${state.vans.van2.riders}명 / 고장 자전거 ${state.vans.van2.bikes}대)`);
        if (dayNotes.length) {
          lines.push(`\n📌 총괄 현장 공지:`);
          dayNotes.forEach(s => lines.push(`• ${s.nameKr}: ${noteText(state.stopNotes[s.id])}`));
        }
        if (openIncs.length) {
          lines.push(`\n🚨 처리 중 상황:`);
          openIncs.forEach(i => lines.push(`• [${i.time}] ${i.stopName} - ${i.note || i.type}`));
        }
      }
      copyTextToClipboard(lines.join("\n"), t("lineReportCopied"));
    }

    function copyTextToClipboard(text, toastMsg) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(toastMsg);
      } catch (err) {
        showToast("複製失敗，請手動選取");
      }
      document.body.removeChild(ta);
    }

    // Settings Center (6 Tabs: SSOT Logistics + Stops/GPS + Excel Sync + Publish + Contacts + System)
    function openSettingsModal() {
      if (state.role !== "admin") return;
      activeSettingsTab = "logistics";
      switchSettingsTab("logistics");
      openModal("modal-settings");
    }

    function switchSettingsTab(tab) {
      activeSettingsTab = tab;
      document.querySelectorAll(".set-tab-btn").forEach(btn => {
        const isActive = btn.id === `set-tab-${tab}`;
        btn.className = `set-tab-btn px-3.5 py-3 text-xs whitespace-nowrap border-b-2 ${
          isActive
            ? (false ? "font-extrabold border-emerald-600 text-emerald-700 bg-emerald-50/60" : "font-extrabold border-blue-600 text-blue-700 bg-white")
            : "font-bold border-transparent text-slate-500 hover:text-slate-700"
        }`;
      });
      renderSettingsTab();
    }

    function renderSettingsTab() {
      const body = document.getElementById("settings-body");

      // TAB 1: 9天總表維護 (1/4 ~ 1/12)
      if (activeSettingsTab === "logistics") {
        const item = state.logistics9Days[activeLogisticsIdx] || state.logistics9Days[0];
        const totalBeds = (Number(item.maleBeds) || 0) + (Number(item.femaleBeds) || 0);
        const totalRideKm = state.routeData.reduce((acc, d) => acc + (parseFloat(d.distance) || 0), 0);

        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 bg-blue-50 border border-blue-200 rounded-xl p-3">
            <div class="text-xs font-extrabold text-blue-900">
              📋 9天行程暨後勤管理總表（1/4–1/12）｜5天騎乘總計：<span class="text-blue-700">${totalRideKm.toFixed(1)} km</span>
            </div>
            <div class="flex flex-wrap gap-1">
              ${state.logistics9Days.map((d, idx) => `
                <button onclick="selectLogisticsDay(${idx})" class="tap-btn px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${
                  idx === activeLogisticsIdx
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : (d.dayId ? "bg-white text-blue-800 border-blue-200 hover:bg-blue-100" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100")
                }">${d.date.split("（")[0]}${d.dayId ? ` D${d.dayId}` : ""}</button>
              `).join("")}
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <div class="text-sm font-black text-slate-900">${escapeHtml(item.date)} — ${escapeHtml(item.activity)}</div>
              ${item.dayId ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">🔗 與 Day ${item.dayId} 騎士導航／指揮系統自動連動</span>` : `<span class="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[11px] font-bold">非騎乘日（後勤與交流）</span>`}
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">活動性質</label><input value="${escapeHtml(item.activity)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'activity', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">行程起點</label><input value="${escapeHtml(item.startPoint)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'startPoint', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">行程終點</label><input value="${escapeHtml(item.endPoint)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'endPoint', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold" /></div>

              <div><label class="block text-[11px] font-bold text-blue-700 mb-0.5">領騎員（連動系統）</label><input value="${escapeHtml(item.lead)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'lead', this.value)" class="w-full rounded-lg border border-blue-300 bg-white px-2.5 py-1.5 text-xs font-extrabold" /></div>
              <div><label class="block text-[11px] font-bold text-blue-700 mb-0.5">每日里程（連動系統）</label><input value="${escapeHtml(item.distance)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'distance', this.value)" class="w-full rounded-lg border border-blue-300 bg-white px-2.5 py-1.5 text-xs font-extrabold" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">集合／出發時間</label><input value="${escapeHtml(item.departTime)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'departTime', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold" /></div>

              <div><label class="block text-[11px] font-bold text-blue-700 mb-0.5">早餐安排（連動系統）</label><input value="${escapeHtml(item.breakfast)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'breakfast', this.value)" class="w-full rounded-lg border border-blue-300 bg-white px-2.5 py-1.5 text-xs" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">午餐時間與地點</label><input value="${escapeHtml(item.lunchInfo)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'lunchInfo', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">晚餐時間與地點</label><input value="${escapeHtml(item.dinner)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'dinner', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>

              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">下榻住宿點</label><input value="${escapeHtml(item.hotel)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'hotel', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">住宿地址</label><input value="${escapeHtml(item.address)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'address', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">入住時間／終點抵達</label><input value="${escapeHtml(item.checkInTime)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'checkInTime', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>

              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">自行車停放方式</label><input value="${escapeHtml(item.bikeParking)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'bikeParking', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">支援車配置（2部9人座）</label><input value="${escapeHtml(item.vansPlan)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'vansPlan', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>
              <div><label class="block text-[11px] font-bold text-slate-500 mb-0.5">當地接待人／電話</label><input value="${escapeHtml(item.localContact)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'localContact', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>
            </div>

            <!-- 床位與人數自動加總 -->
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-200">
              <div><label class="block text-[10px] font-bold text-slate-500">學生人數</label><input value="${escapeHtml(item.students)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'students', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs" /></div>
              <div><label class="block text-[10px] font-bold text-slate-500">老師／大學生</label><input value="${escapeHtml(item.teachers)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'teachers', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs" /></div>
              <div><label class="block text-[10px] font-bold text-slate-500">男性床位數</label><input type="number" min="0" value="${Number(item.maleBeds) || 0}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'maleBeds', Number(this.value))" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold" /></div>
              <div><label class="block text-[10px] font-bold text-slate-500">女性床位數</label><input type="number" min="0" value="${Number(item.femaleBeds) || 0}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'femaleBeds', Number(this.value))" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold" /></div>
              <div class="bg-blue-100 border border-blue-300 rounded-lg px-2.5 py-1 flex flex-col justify-center">
                <span class="text-[10px] font-bold text-blue-700">當日床位總數</span>
                <span class="text-sm font-black text-blue-950">${totalBeds} 床</span>
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-500 mb-0.5">特別活動及備註</label>
              <input value="${escapeHtml(item.remarks)}" onchange="updateLogisticsField(${activeLogisticsIdx}, 'remarks', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" />
            </div>
          </div>
        `;
      }

      // TAB 2: 5天站點與智慧 GPS 維護 (CRUD + Reorder + Smart GPS Paste + Map Verify)
      else if (activeSettingsTab === "stops") {
        const dayObj = getActiveDayObj();
        const dayIdx = state.routeData.findIndex(d => d.dayId === dayObj.dayId);
        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-100 border border-slate-200 rounded-xl p-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-extrabold text-slate-700">編輯騎乘天數：</span>
              <select onchange="selectDay(Number(this.value)); renderSettingsTab();" class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-extrabold bg-white">
                ${state.routeData.map(d => `<option value="${d.dayId}" ${d.dayId === state.activeDay ? "selected" : ""}>${d.dayLabel} (${d.dateZh}) - ${d.stops.length} 站</option>`).join("")}
              </select>
              <div class="flex items-center gap-1 text-xs">
                <span class="font-bold text-slate-500">全程導航涵蓋前</span>
                <input type="number" min="2" max="${dayObj.stops.length}" value="${dayObj.cycleStopCount || dayObj.stops.length}" onchange="updateDayCycleCount(${dayIdx}, Number(this.value))" class="w-12 rounded-lg border border-slate-300 bg-white px-1.5 py-1 text-xs font-extrabold text-center" />
                <span class="font-bold text-slate-500">站</span>
              </div>
            </div>
            <button onclick="addStopToDay(${dayIdx})" class="tap-btn px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm">
              ＋ 新增站點
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-blue-50/70 border border-blue-200 rounded-xl p-3">
            <div><label class="block text-[10px] font-bold text-blue-800">本日路線標題（中文）</label><input value="${escapeHtml(dayObj.titleZh)}" onchange="updateDayField(${dayIdx}, 'titleZh', this.value)" class="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-bold" /></div>
            <div><label class="block text-[10px] font-bold text-blue-800">本日路線標題（韓文）</label><input value="${escapeHtml(dayObj.titleKr)}" onchange="updateDayField(${dayIdx}, 'titleKr', this.value)" class="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs" /></div>
          </div>

          <div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3">
            <label class="block text-[10px] font-bold text-indigo-800">本日總路線地圖連結（改過站點後請換新連結；清空則依站點自動產生）</label>
            <input value="${escapeHtml(dayObj.routeUrl || "")}" onchange="updateDayField(${dayIdx}, 'routeUrl', this.value.trim())" class="w-full rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs" />
          </div>

          <p class="text-[11px] font-bold text-slate-500">改某站的原訂時間或停留分鐘，後面各站會自動順移。</p>

          <div class="space-y-3">
            ${dayObj.stops.map((s, sIdx) => `
              <div class="rounded-xl border border-slate-200 p-3.5 bg-slate-50 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div class="flex items-center gap-2">
                    <span class="w-6 h-6 rounded-lg bg-slate-800 text-white text-xs font-black flex items-center justify-center">${sIdx + 1}</span>
                    <span class="text-xs font-black text-slate-900">${escapeHtml(s.nameZh)}</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <button onclick="moveStopInDay(${dayIdx}, ${sIdx}, -1)" ${sIdx === 0 ? "disabled" : ""} class="tap-btn px-2 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold disabled:opacity-30" title="上移">↑</button>
                    <button onclick="moveStopInDay(${dayIdx}, ${sIdx}, 1)" ${sIdx === dayObj.stops.length - 1 ? "disabled" : ""} class="tap-btn px-2 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold disabled:opacity-30" title="下移">↓</button>
                    <button onclick="verifyStopOnMap(${s.lat}, ${s.lng})" class="tap-btn px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold">📍 地圖確認</button>
                    <button onclick="deleteStopFromDay(${dayIdx}, ${sIdx})" class="tap-btn px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-extrabold" title="刪除此站">🗑️</button>
                  </div>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div><label class="block text-[10px] font-bold text-slate-500">站點類型</label><input value="${escapeHtml(s.typeZh)}" onchange="updateStopField(${sIdx}, 'typeZh', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold" /></div>
                  <div><label class="block text-[10px] font-bold text-slate-500">地點名稱（中文）</label><input value="${escapeHtml(s.nameZh)}" onchange="updateStopField(${sIdx}, 'nameZh', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold" /></div>
                  <div><label class="block text-[10px] font-bold text-slate-500">原訂時間</label><input type="time" value="${s.planned}" onchange="updateStopField(${sIdx}, 'planned', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold" /></div>
                  <div><label class="block text-[10px] font-bold text-slate-500">停留分鐘</label><input type="number" min="0" value="${s.stay}" onchange="updateStopField(${sIdx}, 'stay', Number(this.value))" class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold" /></div>
                </div>

                <div><label class="block text-[10px] font-bold text-slate-500">地址（供顯示與匯出；導航用座標）</label><input value="${escapeHtml(s.address || "")}" onchange="updateStopField(${sIdx}, 'address', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs" /></div>
                <div><label class="block text-[10px] font-bold text-slate-500">本段路線圖連結（上一站 → 本站）</label><input value="${escapeHtml(s.legUrl || "")}" onchange="updateStopField(${sIdx}, 'legUrl', this.value.trim())" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs" /></div>

                <!-- 智慧 GPS 貼上解析列 -->
                <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end bg-white p-2.5 rounded-xl border border-emerald-200">
                  <div class="sm:col-span-6">
                    <label class="block text-[10px] font-extrabold text-emerald-800 mb-0.5">✨ 智慧貼上 GPS 座標或 Google Maps 網址（自動拆解）</label>
                    <div class="flex gap-1.5">
                      <input id="gps-smart-${sIdx}" type="text" placeholder="貼上如 24.2285, 120.5685 或地圖網址" class="flex-1 rounded-lg border border-emerald-300 bg-emerald-50/40 px-2.5 py-1 text-xs" />
                      <button onclick="applySmartGps(${sIdx})" class="tap-btn px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-extrabold shrink-0">解析</button>
                    </div>
                  </div>
                  <div class="sm:col-span-3">
                    <label class="block text-[10px] font-bold text-slate-500 mb-0.5">緯度 (Lat)</label>
                    <input type="number" step="0.000001" value="${s.lat}" onchange="updateStopField(${sIdx}, 'lat', Number(this.value))" class="w-full rounded-lg border border-slate-300 px-2 py-1 text-xs font-mono font-bold" />
                  </div>
                  <div class="sm:col-span-3">
                    <label class="block text-[10px] font-bold text-slate-500 mb-0.5">經度 (Lng)</label>
                    <input type="number" step="0.000001" value="${s.lng}" onchange="updateStopField(${sIdx}, 'lng', Number(this.value))" class="w-full rounded-lg border border-slate-300 px-2 py-1 text-xs font-mono font-bold" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div><label class="block text-[10px] font-bold text-slate-500">補給與支援車說明（中文）</label><input value="${escapeHtml(s.noteZh)}" onchange="updateStopField(${sIdx}, 'noteZh', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs" /></div>
                  <div><label class="block text-[10px] font-bold text-slate-500">地點名稱（韓文）</label><input value="${escapeHtml(s.nameKr)}" onchange="updateStopField(${sIdx}, 'nameKr', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs" /></div>
                  <div class="sm:col-span-2"><label class="block text-[10px] font-bold text-slate-500">補給說明（韓文，留空自動翻譯）</label><input value="${escapeHtml(s.noteKr)}" onchange="updateStopField(${sIdx}, 'noteKr', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs" /></div>
                </div>
              </div>
            `).join("")}
          </div>
        `;
      }

      // TAB 3: Excel 雙向連動 & Google My Maps 產出
      else if (activeSettingsTab === "excel") {
        const totalStops = state.routeData.reduce((a, d) => a + d.stops.length, 0);
        body.innerHTML = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- 匯出區塊 -->
            <div class="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
              <div class="flex items-center gap-2">
                <span class="text-2xl">📤</span>
                <div>
                  <h4 class="text-sm font-black text-emerald-950">一鍵連動匯出 Excel 與 My Maps</h4>
                  <p class="text-[11px] text-emerald-800">依據目前系統內的 9 天總表與 ${totalStops} 個站點即時生成</p>
                </div>
              </div>
              <div class="space-y-2 pt-1">
                <button onclick="exportMasterExcel()" class="tap-btn w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow flex items-center justify-center gap-2">
                  <span>📊</span><span>下載最新版完整 Excel 總表 (.xlsx)</span>
                </button>
                <p class="text-[11px] text-slate-600 leading-relaxed">
                  內含 3 個工作表：<b>① Google_My_Maps匯入表</b>（可直接上傳 Google My Maps）、<b>② 行程暨後勤管理總表_補齊版</b>（9天完整版）、<b>③ 每日時程里程總覽</b>。
                </p>
                <button onclick="exportMyMapsCsv()" class="tap-btn w-full py-2.5 px-4 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-extrabold flex items-center justify-center gap-2">
                  <span>🗺️</span><span>單獨下載 Google My Maps 專用 CSV 檔</span>
                </button>
              </div>
            </div>

            <!-- 匯入區塊 -->
            <div class="rounded-2xl border-2 border-blue-200 bg-blue-50/50 p-4 space-y-3">
              <div class="flex items-center gap-2">
                <span class="text-2xl">📥</span>
                <div>
                  <h4 class="text-sm font-black text-blue-950">上傳 Excel 雙向同步更新系統</h4>
                  <p class="text-[11px] text-blue-800">在電腦修改完 Excel 後直接上傳，全系統站點與總表自動變更</p>
                </div>
              </div>
              <p class="text-[11px] text-slate-600 leading-relaxed">
                支援讀取工作表 <b>「Google_My_Maps匯入表」</b>（自動同步 5 天站點、GPS、時間、領騎與備註）與 <b>「行程暨後勤管理總表_補齊版」</b>（自動同步 9 天住宿、餐飲與床位）。
              </p>
              <label class="tap-btn w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-extrabold shadow flex items-center justify-center gap-2 cursor-pointer">
                <span>📂</span><span>選擇並匯入 .xlsx Excel 檔案</span>
                <input type="file" accept=".xlsx,.xls" onchange="importMasterExcel(event)" class="hidden" />
              </label>
              <div class="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                💡 建議流程：先用左側匯出標準範本 .xlsx → 在電腦編輯確認 → 再從此處上傳回系統即可完美雙向連動！
              </div>
            </div>
          </div>
        `;
      }

      // TAB 5: 緊急聯絡簿
      else if (activeSettingsTab === "contacts") {
        body.innerHTML = `
          <div class="flex justify-end">
            <button onclick="addContact()" class="tap-btn px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm">＋ 新增聯絡人</button>
          </div>
          <div class="space-y-2.5">
            ${state.contacts.map((c, idx) => `
              <div class="rounded-xl border border-slate-200 p-3 bg-slate-50 grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
                <div class="sm:col-span-4"><label class="block text-[10px] font-bold text-slate-500">聯絡人（中文）</label><input value="${escapeHtml(c.nameZh)}" onchange="updateContactField(${idx}, 'nameZh', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold" /></div>
                <div class="sm:col-span-4"><label class="block text-[10px] font-bold text-slate-500">聯絡人（韓文）</label><input value="${escapeHtml(c.nameKr)}" onchange="updateContactField(${idx}, 'nameKr', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs" /></div>
                <div class="sm:col-span-3"><label class="block text-[10px] font-bold text-slate-500">電話號碼</label><input value="${escapeHtml(c.phone)}" onchange="updateContactField(${idx}, 'phone', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono font-bold" /></div>
                <div class="sm:col-span-1 flex justify-end"><button onclick="deleteContact(${idx})" class="tap-btn px-2.5 py-1.5 rounded-lg bg-rose-100 text-rose-700 text-xs font-extrabold">🗑️</button></div>
              </div>
            `).join("")}
          </div>
        `;
      }

      // TAB 6: 密碼與備份
      else {
        body.innerHTML = `
          <div class="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2">
            <div class="text-xs font-extrabold text-slate-800">🔐 修改密碼（至少 6 個字元，需連網）</div>
            <div class="flex gap-2">
              <input id="new-pin-input" type="text" maxlength="20" placeholder="新的總控密碼" class="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold" />
              <button onclick="changeSecret('newPin')" class="tap-btn px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-extrabold">更新總控密碼</button>
            </div>
            <div class="flex gap-2">
              <input id="new-code-input" type="text" maxlength="20" placeholder="新的隊伍通行碼" class="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold" />
              <button onclick="changeSecret('newCode')" class="tap-btn px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-extrabold">更新通行碼</button>
            </div>
          </div>
          <div class="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2.5">
            <div class="text-xs font-extrabold text-slate-800">💾 備份／還原（JSON）</div>
            <div class="flex flex-wrap gap-2">
              <button onclick="exportJsonBackup()" class="tap-btn px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-extrabold">⬇ 匯出 JSON 設定檔</button>
              <label class="tap-btn px-4 py-2 rounded-lg bg-slate-800 text-white text-xs font-extrabold cursor-pointer">
                ⬆ 匯入 JSON 設定檔
                <input type="file" accept=".json" onchange="importJsonBackup(event)" class="hidden" />
              </label>
            </div>
          </div>
          <div class="rounded-xl border border-rose-200 p-4 bg-rose-50 space-y-2">
            <div class="text-xs font-extrabold text-rose-800">⚠️ 清除演練資料（行程本身不受影響）</div>
            <button id="btn-reset-all" onclick="handleCmdResetClick()" class="tap-btn px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-extrabold">清除打卡、註記、公告與突發紀錄</button>
          </div>
        `;
      }
    }

    // --- 9天總表與5天站點連動邏輯 ---
    function selectLogisticsDay(idx) {
      activeLogisticsIdx = idx;
      renderSettingsTab();
    }

    function updateLogisticsField(idx, field, val) {
      const item = state.logistics9Days[idx];
      if (!item) return;
      item[field] = val;
      if (field === "departTime" && item.dayId) applyDepartTime(item, val);
      // 若為騎乘日 (Day 1~5)，自動連動更新 routeData 對應欄位
      if (item.dayId) {
        const dayObj = state.routeData.find(d => d.dayId === item.dayId);
        if (dayObj) {
          if (field === "lead") dayObj.leadZh = val;
          if (field === "breakfast") dayObj.breakfastZh = val;
          if (field === "distance") dayObj.distance = val;
        }
      }
      saveState();
      renderCommand();
      if (field === "maleBeds" || field === "femaleBeds") renderSettingsTab();
      showToast(t("toastSaved"));
    }

    function updateDayField(dayIdx, field, val) {
      state.routeData[dayIdx][field] = val;
      // 反向同步至 9 天總表
      const dayId = state.routeData[dayIdx].dayId;
      const logItem = state.logistics9Days.find(x => x.dayId === dayId);
      if (logItem) {
        if (field === "leadZh") logItem.lead = val;
        if (field === "breakfastZh") logItem.breakfast = val;
        if (field === "distance") logItem.distance = val;
      }
      saveState(); renderCommand(); showToast(t("toastSaved"));
    }

    function updateDayCycleCount(dayIdx, val) {
      const d = state.routeData[dayIdx];
      if (!d) return;
      d.cycleStopCount = Math.max(2, Math.min(d.stops.length, val || d.stops.length));
      saveState(); renderCommand(); showToast(t("toastSaved"));
    }

    // 改原訂時間或停留分鐘，後面各站一起順移（騎車時間維持不變）
    function updateStopField(stopIdx, field, val) {
      const day = getActiveDayObj();
      const stop = day.stops[stopIdx];
      if (field === "planned") {
        if (!val) return;
        shiftFrom(day, stopIdx, val, true);
      } else {
        if (field === "stay") {
          val = Math.max(0, val || 0);
          const delta = val - (Number(stop.stay) || 0);
          day.stops.slice(stopIdx + 1).forEach(s => { s.planned = toHHMM(toMins(s.planned) + delta); });
        }
        stop[field] = val;
        if (field === "lat" || field === "lng") stop.legUrl = "";
      }
      // 只更新時間欄，不重畫表單，避免游標跳走
      if (field === "planned" || field === "stay") {
        document.querySelectorAll(`input[onchange*="'planned'"]`).forEach((el, i) => { if (i !== stopIdx) el.value = day.stops[i].planned; });
      }
      saveState(); renderCommand(); showToast(t("toastSaved"));
    }

    function addStopToDay(dayIdx) {
      const d = state.routeData[dayIdx];
      if (!d) return;
      const last = d.stops[d.stops.length - 1] || { lat: 25.0330, lng: 121.5654, planned: "12:00" };
      const newStop = {
        id: `d${d.dayId}s_${Date.now()}`,
        typeZh: "休息點", typeKr: "",
        nameZh: "新休息站（請編輯名稱）", nameKr: "",
        planned: last.planned || "12:00", stay: 25,
        lat: Number(last.lat) || 25.0330, lng: Number(last.lng) || 121.5654,
        noteZh: "請輸入補給與停車說明", noteKr: ""
      };
      d.stops.push(newStop);
      if ((d.cycleStopCount || 0) >= d.stops.length - 1) d.cycleStopCount = d.stops.length;
      saveState(); renderCommand(); renderSettingsTab();
      showToast("✅ 已新增站點，請填寫名稱並貼上 GPS 座標");
    }

    function deleteStopFromDay(dayIdx, stopIdx) {
      const d = state.routeData[dayIdx];
      if (!d || d.stops.length <= 2) {
        showToast("⚠️ 每天至少需保留 2 個站點（起點與終點）");
        return;
      }
      d.stops.splice(stopIdx, 1);
      if (d.cycleStopCount > d.stops.length) d.cycleStopCount = d.stops.length;
      saveState(); renderCommand(); renderSettingsTab();
      showToast("🗑️ 已刪除站點");
    }

    function moveStopInDay(dayIdx, stopIdx, delta) {
      const d = state.routeData[dayIdx];
      const target = stopIdx + delta;
      if (!d || target < 0 || target >= d.stops.length) return;
      const tmp = d.stops[stopIdx];
      d.stops[stopIdx] = d.stops[target];
      d.stops[target] = tmp;
      saveState(); renderCommand(); renderSettingsTab();
    }

    // 智慧 GPS 解析器（支援直接座標、Google Maps @lat,lng、!3dlat!4dlng、q=lat,lng）
    function parseSmartGps(raw) {
      if (!raw) return null;
      const str = raw.trim();
      let m = str.match(/@(-?\d+\.\d+),\s*(-?\d+\.\d+)/);
      if (!m) m = str.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
      if (!m) m = str.match(/[?&](?:q|destination|ll)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/);
      if (!m) m = str.match(/(-?\d+\.\d+)\s*[,\s]\s*(-?\d+\.\d+)/);
      if (!m) return null;
      const lat = Number(parseFloat(m[1]).toFixed(6));
      const lng = Number(parseFloat(m[2]).toFixed(6));
      if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
      return { lat, lng };
    }

    function applySmartGps(stopIdx) {
      const inputEl = document.getElementById(`gps-smart-${stopIdx}`);
      if (!inputEl) return;
      const parsed = parseSmartGps(inputEl.value);
      if (!parsed) {
        showToast("❌ 無法辨識座標，請貼上如 24.2285, 120.5685 或 Google Maps 網址");
        return;
      }
      const stop = getActiveDayObj().stops[stopIdx];
      stop.lat = parsed.lat;
      stop.lng = parsed.lng;
      stop.legUrl = "";
      saveState(); renderCommand(); renderSettingsTab();
      showToast(`✅ 已成功解析座標：${parsed.lat}, ${parsed.lng}`);
    }

    function verifyStopOnMap(lat, lng) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, "_blank", "noopener,noreferrer");
    }

    function addContact() {
      state.contacts.push({ id: "c_" + Date.now(), nameZh: "新聯絡人", nameKr: "", phone: "0900-000-000", urgent: false });
      saveState(); renderCommand(); renderSettingsTab(); showToast("✅ 已新增聯絡人");
    }

    function deleteContact(idx) {
      state.contacts.splice(idx, 1);
      saveState(); renderCommand(); renderSettingsTab(); showToast("🗑️ 已刪除聯絡人");
    }

    function updateContactField(cIdx, field, val) { state.contacts[cIdx][field] = val; saveState(); renderCommand(); showToast(t("toastSaved")); }

    // --- Excel 雙向匯出／匯入 & Google My Maps CSV 產出 ---
    function buildMyMapsRows() {
      const rows = [];
      state.routeData.forEach(d => {
        const shortDate = (d.dateZh || "").split("（")[0];
        const dayTag = `${d.dayLabel} (${shortDate})`;
        d.stops.forEach((s, idx) => {
          const departTime = s.stay > 0 ? toHHMM(toMins(s.planned) + Number(s.stay)) : "";
          const timeRange = s.stay > 0 ? `${s.planned}–${departTime}` : `${s.planned}`;
          const fNote = state.stopNotes[s.id] && state.stopNotes[s.id].text ? `【現場註記】${state.stopNotes[s.id].text}` : "";
          const fullNote = [s.noteZh, fNote].filter(Boolean).join("｜");
          rows.push({
            "天數": dayTag,
            "順序": idx + 1,
            "站點類型": s.typeZh,
            "地點名稱": s.nameZh,
            "地址/位置": s.address || s.nameZh,
            "緯度": Number(s.lat),
            "經度": Number(s.lng),
            "預計抵離時間": timeRange,
            "停留分鐘": Number(s.stay) || 0,
            "領騎員": d.leadZh,
            "補給與支援車備註": fullNote,
            "資料狀態": "系統最新同步"
          });
        });
      });
      return rows;
    }

    function exportMyMapsCsv() {
      const rows = buildMyMapsRows();
      const headers = Object.keys(rows[0]);
      const csvLines = [
        headers.join(","),
        ...rows.map(r => headers.map(h => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(","))
      ];
      const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `PEACE_ROAD_2027_GoogleMyMaps_${getNowHHMM().replace(":", "")}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("✅ 已下載 Google My Maps 專用 CSV 檔！");
    }

    function exportMasterExcel() {
      if (typeof XLSX === "undefined") {
        showToast("❌ Excel 元件尚未載入完成，請確認網路連線後重試");
        return;
      }
      const wb = XLSX.utils.book_new();

      // Sheet 1: Google_My_Maps匯入表
      const mmRows = buildMyMapsRows();
      const ws1 = XLSX.utils.json_to_sheet(mmRows);
      XLSX.utils.book_append_sheet(wb, ws1, "Google_My_Maps匯入表");

      // Sheet 2: 行程暨後勤管理總表_補齊版 (9天橫向管理表)
      const datesHeader = ["管理項目", ...state.logistics9Days.map(d => d.date)];
      const fieldSpecs = [
        ["活動性質", "activity"], ["行程起點", "startPoint"], ["行程終點", "endPoint"],
        ["每日騎乘里程（km）", "distance"], ["預計純騎乘時長", "moveTime"], ["含休息午餐總時長", "totalTime"],
        ["早餐地點／自理或內附", "breakfast"], ["領騎員", "lead"], ["支援車配置（2部9人座）", "vansPlan"],
        ["集合／出發時間", "departTime"], ["午餐｜時間、地點", "lunchInfo"], ["終點抵達時間", "arriveTime"],
        ["下榻住宿點", "hotel"], ["住宿地址", "address"], ["入住時間", "checkInTime"],
        ["晚餐｜時間、地點", "dinner"], ["自行車停放｜地點、方式", "bikeParking"],
        ["學生人數（男／女）", "students"], ["老師人數（男／女）", "teachers"],
        ["大學生（男／女）", "univ"], ["台灣工作人員（男／女）", "staff"],
        ["男性住宿床位數", "maleBeds"], ["女性住宿床位數", "femaleBeds"]
      ];
      const aoa2 = [datesHeader];
      fieldSpecs.forEach(([label, key]) => {
        aoa2.push([label, ...state.logistics9Days.map(d => d[key] ?? "")]);
      });
      aoa2.push(["當日總人數／床位總數", ...state.logistics9Days.map(d => (Number(d.maleBeds) || 0) + (Number(d.femaleBeds) || 0))]);
      aoa2.push(["當地接待人／聯絡電話", ...state.logistics9Days.map(d => d.localContact ?? "")]);
      aoa2.push(["特別活動及備註", ...state.logistics9Days.map(d => d.remarks ?? "")]);
      const ws2 = XLSX.utils.aoa_to_sheet(aoa2);
      XLSX.utils.book_append_sheet(wb, ws2, "行程暨後勤管理總表_補齊版");

      // Sheet 3: 每日時程里程總覽
      const sumRows = state.routeData.map(d => {
        const restStops = d.stops.filter(s => (Number(s.stay) || 0) > 0);
        const totalStay = restStops.reduce((a, s) => a + (Number(s.stay) || 0), 0);
        return {
          "騎乘天數": d.dayLabel,
          "日期": d.dateZh,
          "起訖路線": d.titleZh,
          "騎乘里程": d.distance,
          "總站點數": d.stops.length,
          "休息與午餐總時(分)": totalStay,
          "領騎員": d.leadZh,
          "預計出發": d.stops[0]?.planned || "",
          "預計抵達": d.stops[d.stops.length - 1]?.planned || ""
        };
      });
      const ws3 = XLSX.utils.json_to_sheet(sumRows);
      XLSX.utils.book_append_sheet(wb, ws3, "每日時程里程總覽");

      XLSX.writeFile(wb, `PEACE_ROAD_2027_完整規劃與GoogleMyMaps_${getNowHHMM().replace(":", "")}.xlsx`);
      showToast("✅ 已匯出完整 3 工作表 Excel (.xlsx)！");
    }

    function importMasterExcel(event) {
      const file = event.target.files[0];
      if (!file) return;
      if (typeof XLSX === "undefined") {
        showToast("❌ Excel 元件尚未載入，請確認網路連線");
        return;
      }
      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const data = new Uint8Array(e.target.result);
          const wb = XLSX.read(data, { type: "array" });
          let importedStopsCount = 0;
          let updatedLogisticsCount = 0;

          // 1. 解析「Google_My_Maps匯入表」（或第一個工作表）
          const mmSheetName = wb.SheetNames.find(n => n.includes("Google_My_Maps") || n.includes("MyMaps")) || wb.SheetNames[0];
          const mmJson = XLSX.utils.sheet_to_json(wb.Sheets[mmSheetName] || {});
          if (mmJson.length && (mmJson[0]["地點名稱"] || mmJson[0]["緯度"])) {
            const grouped = { 1: [], 2: [], 3: [], 4: [], 5: [] };
            const leadsByDay = {};
            mmJson.forEach((row, idx) => {
              const dayStr = String(row["天數"] || "");
              const m = dayStr.match(/Day\s*([1-5])/i) || dayStr.match(/([1-5])/);
              const dId = m ? Number(m[1]) : 1;
              if (!grouped[dId]) return;
              const timeStr = String(row["預計抵離時間"] || "08:00");
              const timeMatch = timeStr.match(/(\d{1,2}:\d{2})/);
              const planned = timeMatch ? timeMatch[1].padStart(5, "0") : "08:00";
              const lat = parseFloat(row["緯度"]);
              const lng = parseFloat(row["經度"]);
              if (row["領騎員"] && row["領騎員"] !== "—") leadsByDay[dId] = String(row["領騎員"]).trim();

              const existingDay = state.routeData.find(d => d.dayId === dId);
              const matchedOld = existingDay?.stops.find(s => s.nameZh === String(row["地點名稱"] || "").trim());

              grouped[dId].push({
                id: matchedOld ? matchedOld.id : `d${dId}s_imp_${idx}`,
                typeZh: String(row["站點類型"] || "休息點").trim(),
                typeKr: matchedOld ? matchedOld.typeKr : String(row["站點類型"] || "휴식").trim(),
                nameZh: String(row["地點名稱"] || "未命名站點").trim(),
                nameKr: matchedOld ? matchedOld.nameKr : String(row["地點名稱"] || "").trim(),
                address: String(row["地址/位置"] || "").trim() === String(row["地點名稱"] || "").trim() ? (matchedOld?.address || "") : String(row["地址/位置"] || "").trim(),
                legUrl: matchedOld?.legUrl || "",
                planned,
                stay: Number(row["停留分鐘"]) || 0,
                lat: isNaN(lat) ? (matchedOld ? matchedOld.lat : 25.033) : lat,
                lng: isNaN(lng) ? (matchedOld ? matchedOld.lng : 121.565) : lng,
                noteZh: String(row["補給與支援車備註"] || "").split("【現場註記】")[0].replace(/｜$/, "").trim(),
                noteKr: matchedOld ? matchedOld.noteKr : String(row["補給與支援車備註"] || "").trim()
              });
              importedStopsCount++;
            });

            state.routeData.forEach(d => {
              if (grouped[d.dayId] && grouped[d.dayId].length >= 2) {
                d.stops = grouped[d.dayId];
                if (d.cycleStopCount > d.stops.length) d.cycleStopCount = d.stops.length;
                if (leadsByDay[d.dayId]) d.leadZh = leadsByDay[d.dayId];
              }
            });
          }

          // 2. 解析「行程暨後勤管理總表_補齊版」
          const logSheetName = wb.SheetNames.find(n => n.includes("管理總表") || n.includes("後勤"));
          if (logSheetName) {
            const aoa = XLSX.utils.sheet_to_json(wb.Sheets[logSheetName], { header: 1 });
            const hdrRowIdx = aoa.findIndex(r => r && String(r[0] || "").includes("管理項目"));
            if (hdrRowIdx !== -1) {
              const labelMap = {
                "含休息午餐總時長": "totalTime", "預計純騎乘時長": "moveTime", "支援車配置": "vansPlan", "終點抵達時間": "arriveTime",
                "學生人數（男": "students", "老師人數": "teachers", "大學生": "univ", "台灣工作人員": "staff",
                "活動性質": "activity", "行程起點": "startPoint", "行程終點": "endPoint",
                "每日騎乘里程": "distance", "早餐": "breakfast", "領騎員": "lead",
                "集合／出發時間": "departTime", "午餐": "lunchInfo", "下榻住宿點": "hotel",
                "住宿地址": "address", "入住時間": "checkInTime", "晚餐": "dinner",
                "自行車停放": "bikeParking", "男性住宿床位數": "maleBeds", "女性住宿床位數": "femaleBeds",
                "當地接待人": "localContact", "特別活動及備註": "remarks"
              };
              for (let r = hdrRowIdx + 1; r < aoa.length; r++) {
                const rowLabel = String(aoa[r]?.[0] || "");
                const matchedKey = Object.keys(labelMap).find(k => rowLabel.includes(k));
                if (!matchedKey) continue;
                const prop = labelMap[matchedKey];
                for (let c = 1; c <= 9; c++) {
                  if (!state.logistics9Days[c - 1]) continue;
                  const cellVal = aoa[r][c];
                  if (cellVal !== undefined && cellVal !== null && cellVal !== "") {
                    state.logistics9Days[c - 1][prop] = (prop === "maleBeds" || prop === "femaleBeds") ? (Number(cellVal) || 0) : String(cellVal);
                    updatedLogisticsCount++;
                  }
                }
              }
              // 同步 9 天總表到 5 天騎乘資料
              state.logistics9Days.forEach(item => {
                if (!item.dayId) return;
                const d = state.routeData.find(x => x.dayId === item.dayId);
                if (d) {
                  if (item.lead && item.lead !== "—") d.leadZh = item.lead;
                  if (item.breakfast) d.breakfastZh = item.breakfast;
                  if (item.distance && item.distance !== "—") d.distance = item.distance;
                }
              });
            }
          }

          if (importedStopsCount === 0 && updatedLogisticsCount === 0) {
            showToast("⚠️ 未偵測到可辨識的工作表格式，請使用系統匯出的 Excel 範本");
            return;
          }
          saveState();
          renderCommand();
          renderSettingsTab();
          showToast(`✅ Excel 匯入成功！已連動更新 ${importedStopsCount} 個站點與 9 天後勤總表`);
        } catch (err) {
          console.error(err);
          showToast("❌ Excel 解析失敗，請確認檔案未受損");
        }
      };
      reader.readAsArrayBuffer(file);
      event.target.value = "";
    }


    // =========================================================================
    // 9. UI HELPERS & INIT
    // =========================================================================
    function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
    function closeModal(id) { document.getElementById(id).classList.add("hidden"); }

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.remove("hidden");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    