(function () {
  const DATA = window.TABLEFLIP_DASHBOARD;
  const sessionMap = Object.fromEntries(DATA.sessions.map(s => [s.id, s]));

  const ICONS = {
    overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
    board: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/></svg>`,
    history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    revisions: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
    metrics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/></svg>`
  };

  const STATUS_META = {
    todo: { label: "待启动", cls: "st-todo" },
    in_progress: { label: "进行中", cls: "st-in_progress" },
    waiting: { label: "排期等待", cls: "st-waiting" },
    done: { label: "已完成", cls: "st-done" }
  };

  const PRIO_META = {
    P0: { label: "P0 核心", cls: "tag-p0", rank: 0 },
    P1: { label: "P1 重要", cls: "tag-p1", rank: 1 },
    P2: { label: "P2 常规", cls: "tag-p2", rank: 2 },
    LONG: { label: "长期积累", cls: "tag-long", rank: 3 }
  };

  const state = {
    view: "overview",       // overview | board | history | revisions | metrics
    sessionFilter: "ALL",   // ALL | session.id
    boardLayout: "list",    // list | kanban
    prioFilter: "ALL",
    showDone: false,
    query: ""
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function daysUntil(dateStr) {
    const today = new Date();
    const t = new Date(dateStr + "T00:00:00");
    return Math.ceil((t - today) / 86400000);
  }

  function renderRail() {
    $("rail-stage").textContent = "阶段 2 · 一平米样板间";
    $("repo-link").href = DATA.meta.repoUrl;
    $("rail-branch").textContent = `分支：${DATA.meta.branch}`;
    $("rail-updated").textContent = `更新：${DATA.meta.lastUpdated}`;
    const testScore = (DATA.kpis[0] && DATA.kpis[0].value.split("·")[1]) ? DATA.kpis[0].value.split("·")[1].trim() : "PASS";
    $("commit-badge").textContent = `HEAD ${DATA.meta.latestCommit} · ${testScore} PASS`;

    const activeTasks = DATA.tasks.filter(t => t.status !== "done").length;
    const views = [
      { id: "overview", label: "总览与焦点", count: null },
      { id: "board", label: "任务看板", count: activeTasks, alert: activeTasks > 0 },
      { id: "history", label: "历史轨迹", count: DATA.history.length },
      { id: "revisions", label: "返修与避坑", count: DATA.revisions.length },
      { id: "metrics", label: "门禁与账本", count: null }
    ];

    $("primary-nav").innerHTML = views.map(v => `
      <button class="nav-item ${state.view === v.id && state.sessionFilter === "ALL" ? "active" : ""}" data-view="${v.id}">
        <span class="nav-item-left">${ICONS[v.id]}<span>${v.label}</span></span>
        ${v.count !== null ? `<span class="nav-count ${v.alert ? "alert" : ""}">${v.count}</span>` : ""}
      </button>`).join("");

    $("session-nav").innerHTML = DATA.sessions.map(s => {
      const open = DATA.tasks.filter(t => t.session === s.id && t.status !== "done").length;
      const isAct = state.sessionFilter === s.id;
      return `
        <button class="nav-item ${isAct ? "active" : ""}" data-session="${s.id}">
          <span class="nav-item-left">
            <span class="session-dot" style="background:${s.color}"></span>
            <span>${esc(s.name)}</span>
          </span>
          <span class="nav-count">${open}</span>
        </button>`;
    }).join("");

    $("primary-nav").querySelectorAll("[data-view]").forEach(btn => {
      btn.onclick = () => {
        state.view = btn.dataset.view;
        state.sessionFilter = "ALL";
        render();
      };
    });

    $("session-nav").querySelectorAll("[data-session]").forEach(btn => {
      btn.onclick = () => {
        state.sessionFilter = btn.dataset.session;
        if (state.view === "overview" || state.view === "metrics") state.view = "board";
        render();
      };
    });
  }

  function matchesQuery(text) {
    const q = state.query.trim().toLowerCase();
    return !q || text.toLowerCase().includes(q);
  }

  function renderOverview() {
    const doneTasks = DATA.tasks.filter(t => t.status === "done").length;
    const totalTasks = DATA.tasks.length;
    const pct = Math.round((doneTasks / totalTasks) * 100);
    const d1225 = daysUntil("2026-12-25");
    const paid = DATA.budget.filter(b => b.status === "paid").reduce((a, b) => a + b.cost, 0);
    const planned = DATA.budget.filter(b => b.status === "planned").reduce((a, b) => a + b.cost, 0);

    const kpiHTML = `
      <section class="kpi-strip">
        <div class="kpi">
          <div class="kpi-head"><span>工程硬门禁</span><span class="tag st-done">全绿通过</span></div>
          <div class="kpi-val">${esc((DATA.kpis[0]?.value.split("·")[1] || "PASS").trim())}</div>
          <div class="kpi-sub">check_repo 6/6 · 最大源码 ${esc(DATA.kpis[1]?.value || "≤400 行")}</div>
          <div class="kpi-bar"><div class="kpi-bar-fill" style="width:100%;background:#2B6A4A"></div></div>
        </div>
        <div class="kpi">
          <div class="kpi-head"><span>门禁 2 真人盲测</span><span class="tag tag-p0">阶段 3 门槛</span></div>
          <div class="kpi-val">0 / 5 局</div>
          <div class="kpi-sub">待录入 docs/PLAYTEST_LOG.md</div>
          <div class="kpi-bar"><div class="kpi-bar-fill" style="width:4%;background:#C2412D"></div></div>
        </div>
        <div class="kpi">
          <div class="kpi-head"><span>3D 林知夏外包排期</span><span class="tag st-waiting">${d1225 > 0 ? `距开工 ${d1225} 天` : "已到排期"}</span></div>
          <div class="kpi-val">12.25 开工</div>
          <div class="kpi-sub">nikome 已敲定（940 元 · 配件 235 元）</div>
          <div class="kpi-bar"><div class="kpi-bar-fill" style="width:65%;background:#B07219"></div></div>
        </div>
        <div class="kpi">
          <div class="kpi-head"><span>总任务完成度</span><span class="tag st-in_progress">${doneTasks} / ${totalTasks}</span></div>
          <div class="kpi-val">${pct}%</div>
          <div class="kpi-sub">3D 锁定预算 ¥${(paid + planned).toFixed(0)}（已付 ¥${paid.toFixed(0)}）</div>
          <div class="kpi-bar"><div class="kpi-bar-fill" style="width:${pct}%;background:#2A5B84"></div></div>
        </div>
      </section>`;

    // Actionable Spotlight: P0 + P1 non-done tasks sorted by priority
    const spotlight = DATA.tasks
      .filter(t => t.status !== "done" && (t.priority === "P0" || t.priority === "P1"))
      .filter(t => matchesQuery(`${t.id} ${t.title} ${t.summary}`))
      .sort((a, b) => PRIO_META[a.priority].rank - PRIO_META[b.priority].rank)
      .slice(0, 6);

    const spotlightHTML = `
      <div class="sec-head">
        <div class="sec-title">当前推进焦点（仅展示未完成 P0 / P1）</div>
        <span class="sec-sub">点击任意卡片查看交付物与下一步行动</span>
      </div>
      <div class="focus-grid">
        ${spotlight.map(t => {
          const s = sessionMap[t.session];
          const p = PRIO_META[t.priority];
          const st = STATUS_META[t.status];
          return `
            <div class="focus-card" style="--accent:${s.color}" data-task="${esc(t.id)}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <div style="display:flex;gap:6px;align-items:center;">
                  <span class="tag ${p.cls}">${p.label}</span>
                  <span class="tag ${st.cls}">${st.label}</span>
                </div>
                <span class="row-id">${esc(t.id)}</span>
              </div>
              <div style="font-size:14.5px;font-weight:700;line-height:1.4;">${esc(t.title)}</div>
              <div style="font-size:12.5px;color:#524D49;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(t.summary)}</div>
              <div style="margin-top:auto;padding-top:8px;border-top:1px solid rgba(26,24,23,0.07);display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#857E78;">
                <span style="display:inline-flex;align-items:center;gap:6px;color:#524D49;font-weight:600;">
                  <span class="session-dot" style="background:${s.color}"></span>${esc(s.name)}
                </span>
                <span>${esc(t.updated)}</span>
              </div>
            </div>`;
        }).join("")}
      </div>`;

    // 6-Session Health Matrix
    const sessionsHTML = `
      <div class="sec-head">
        <div class="sec-title">各 AI 会话进度矩阵</div>
        <span class="sec-sub">点击任一会话直接切入该会话专属任务板</span>
      </div>
      <div class="session-grid">
        ${DATA.sessions.map(s => {
          const all = DATA.tasks.filter(t => t.session === s.id);
          const done = all.filter(t => t.status === "done").length;
          const openList = all.filter(t => t.status !== "done").sort((a, b) => PRIO_META[a.priority].rank - PRIO_META[b.priority].rank);
          const ratio = all.length ? Math.round((done / all.length) * 100) : 100;
          const nextTask = openList[0];
          return `
            <div class="session-card" data-jump-session="${s.id}">
              <div class="sc-top">
                <div class="sc-name"><span class="session-dot" style="background:${s.color}"></span>${esc(s.name)}</div>
                <span class="sc-ratio">${done}/${all.length} 完成</span>
              </div>
              <div class="track"><div class="fill" style="width:${ratio}%;background:${s.color}"></div></div>
              <div class="sc-now">
                ${nextTask
                  ? `<strong>当前待推：</strong>${esc(nextTask.title)}`
                  : `<strong>状态：</strong>当前阶段任务已全部收口`}
              </div>
            </div>`;
        }).join("")}
      </div>`;

    // Recent 3 Milestones
    const recentHTML = `
      <div class="sec-head">
        <div class="sec-title">最近关键推进</div>
        <button class="seg-btn" id="jump-history" style="background:#FFF;border:1px solid rgba(26,24,23,0.12);">查看全部 ${DATA.history.length} 条轨迹 →</button>
      </div>
      <div class="tl-list">
        ${DATA.history.slice(0, 3).map(h => {
          const s = sessionMap[h.session];
          return `
            <div class="tl-row">
              <div class="tl-time">${esc(h.date.slice(5))}</div>
              <div>
                <div class="tl-top">
                  <span class="tag" style="background:#F2F0EC;color:${s.color}">${esc(s.name)}</span>
                  <span class="tag st-todo" style="font-family:Consolas,monospace;">${esc(h.commit)}</span>
                </div>
                <div class="tl-title">${esc(h.title)}</div>
                <div class="tl-detail">${esc(h.detail)}</div>
              </div>
            </div>`;
        }).join("")}
      </div>`;

    return kpiHTML + spotlightHTML + sessionsHTML + recentHTML;
  }

  function renderBoard() {
    const doneTotal = DATA.tasks.filter(t =>
      (state.sessionFilter === "ALL" || t.session === state.sessionFilter) && t.status === "done"
    ).length;

    const tasks = DATA.tasks.filter(t => {
      if (state.sessionFilter !== "ALL" && t.session !== state.sessionFilter) return false;
      if (state.prioFilter !== "ALL" && t.priority !== state.prioFilter) return false;
      if (!state.showDone && t.status === "done") return false;
      return matchesQuery(`${t.id} ${t.title} ${t.summary} ${t.deliverable} ${sessionMap[t.session]?.name || ""}`);
    });

    const toolbar = `
      <div class="toolbar">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <div class="segmented" id="prio-seg">
            ${[["ALL","全部优先级"],["P0","P0"],["P1","P1"],["P2","P2"],["LONG","长期"]].map(([k,v]) =>
              `<button class="seg-btn ${state.prioFilter === k ? "active" : ""}" data-prio="${k}">${v}</button>`
            ).join("")}
          </div>
          <button class="toggle-done-btn ${state.showDone ? "active" : ""}" id="toggle-done">
            ${state.showDone ? "✓ 已显示归档完成项" : `显示已完成归档 (${doneTotal})`}
          </button>
        </div>
        <div class="segmented" id="layout-seg">
          <button class="seg-btn ${state.boardLayout === "list" ? "active" : ""}" data-layout="list">按会话清单</button>
          <button class="seg-btn ${state.boardLayout === "kanban" ? "active" : ""}" data-layout="kanban">按状态分列</button>
        </div>
      </div>`;

    if (!tasks.length) {
      return toolbar + `<div class="empty">当前筛选下没有待办任务。点击上方「显示已完成归档」可查看历史已完成项。</div>`;
    }

    if (state.boardLayout === "kanban") {
      const cols = state.showDone ? ["todo", "in_progress", "waiting", "done"] : ["todo", "in_progress", "waiting"];
      return toolbar + `
        <div class="kanban-cols" style="grid-template-columns:repeat(${cols.length}, minmax(0, 1fr));">
          ${cols.map(st => {
            const list = tasks.filter(t => t.status === st).sort((a, b) => PRIO_META[a.priority].rank - PRIO_META[b.priority].rank);
            return `
              <div class="k-col">
                <div class="k-col-head">
                  <span>${STATUS_META[st].label}</span>
                  <span class="tag ${STATUS_META[st].cls}">${list.length}</span>
                </div>
                <div class="k-list">
                  ${list.length ? list.map(t => {
                    const s = sessionMap[t.session];
                    const p = PRIO_META[t.priority];
                    return `
                      <div class="k-card ${t.status === "done" ? "is-done" : ""}" data-task="${esc(t.id)}">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                          <span class="tag ${p.cls}">${p.label}</span>
                          <span class="row-id">${esc(t.id)}</span>
                        </div>
                        <div class="k-title">${esc(t.title)}</div>
                        <div style="font-size:12px;color:#524D49;line-height:1.45;">${esc(t.summary)}</div>
                        <div class="k-foot">
                          <span style="display:inline-flex;align-items:center;gap:5px;"><span class="session-dot" style="background:${s.color}"></span>${esc(s.name)}</span>
                          <span>${esc(t.updated)}</span>
                        </div>
                      </div>`;
                  }).join("") : `<div style="font-size:12px;color:#857E78;text-align:center;padding:18px 0;">暂无</div>`}
                </div>
              </div>`;
          }).join("")}
        </div>`;
    }

    // Session grouped crisp list
    const sessionsToShow = state.sessionFilter === "ALL" ? DATA.sessions : DATA.sessions.filter(s => s.id === state.sessionFilter);
    return toolbar + sessionsToShow.map(s => {
      const list = tasks
        .filter(t => t.session === s.id)
        .sort((a, b) => (a.status === "done") - (b.status === "done") || PRIO_META[a.priority].rank - PRIO_META[b.priority].rank);
      if (!list.length) return "";
      return `
        <section class="group-block">
          <div class="group-head">
            <div class="group-head-left">
              <span class="session-dot" style="background:${s.color}"></span>
              <div>
                <h3>${esc(s.name)}</h3>
                <p>${esc(s.desc)}</p>
              </div>
            </div>
            <span class="nav-count">${list.length} 项</span>
          </div>
          ${list.map(t => {
            const p = PRIO_META[t.priority];
            const st = STATUS_META[t.status];
            return `
              <div class="task-row ${t.status === "done" ? "is-done" : ""}" data-task="${esc(t.id)}">
                <div class="row-id">${esc(t.id)}</div>
                <div style="min-width:0;">
                  <div class="row-main-title">${esc(t.title)}</div>
                  <div class="row-main-sub">${esc(t.summary)}</div>
                </div>
                <div class="row-deliv" title="${esc(t.deliverable)}">${esc(t.deliverable)}</div>
                <div class="row-tags">
                  <span class="tag ${p.cls}">${t.priority === "LONG" ? "长期" : t.priority}</span>
                  <span class="tag ${st.cls}">${st.label}</span>
                </div>
              </div>`;
          }).join("")}
        </section>`;
    }).join("");
  }

  function renderHistory() {
    const list = DATA.history.filter(h => {
      if (state.sessionFilter !== "ALL" && h.session !== state.sessionFilter) return false;
      return matchesQuery(`${h.title} ${h.detail} ${h.commit} ${sessionMap[h.session]?.name || ""}`);
    });
    if (!list.length) return `<div class="empty">暂无匹配的历史轨迹记录。</div>`;

    const grouped = {};
    list.forEach(h => {
      const day = h.date.slice(0, 10);
      (grouped[day] = grouped[day] || []).push(h);
    });

    return Object.entries(grouped).map(([day, items]) => `
      <section class="day-group">
        <div class="day-label">${esc(day)}</div>
        <div class="tl-list">
          ${items.map(h => {
            const s = sessionMap[h.session];
            return `
              <div class="tl-row">
                <div class="tl-time">${esc(h.date.slice(11))}</div>
                <div>
                  <div class="tl-top">
                    <span class="tag" style="background:#F2F0EC;color:${s.color}"><span class="session-dot" style="background:${s.color};width:6px;height:6px;"></span>${esc(s.name)}</span>
                    <span class="tag st-todo" style="font-family:Consolas,monospace;">${esc(h.commit)}</span>
                  </div>
                  <div class="tl-title">${esc(h.title)}</div>
                  <div class="tl-detail">${esc(h.detail)}</div>
                </div>
              </div>`;
          }).join("")}
        </div>
      </section>`).join("");
  }

  function renderRevisions() {
    const list = DATA.revisions.filter(r => {
      if (state.sessionFilter !== "ALL" && r.session !== state.sessionFilter) return false;
      return matchesQuery(`${r.id} ${r.title} ${r.problem} ${r.process} ${r.outcome}`);
    });
    if (!list.length) return `<div class="empty">暂无匹配的返修记录。</div>`;

    return `<div class="rev-list">${list.map(r => {
      const s = sessionMap[r.session];
      return `
        <article class="rev-item">
          <div class="rev-item-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-p0">${esc(r.severity)}</span>
              <span class="tag" style="background:#F2F0EC;color:${s.color}"><span class="session-dot" style="background:${s.color};width:6px;height:6px;"></span>${esc(s.name)}</span>
              <span class="rev-item-title">${esc(r.title)}</span>
            </div>
            <span class="row-id">${esc(r.id)} · ${esc(r.date)}</span>
          </div>
          <div class="rev-flow">
            <div class="rev-step">
              <div class="rev-step-label">01 · 问题与诱因</div>
              ${esc(r.problem)}
            </div>
            <div class="rev-step">
              <div class="rev-step-label">02 · 排查与迭代过程</div>
              ${esc(r.process)}
            </div>
            <div class="rev-step outcome">
              <div class="rev-step-label">03 · 最终定案与经验沉淀</div>
              ${esc(r.outcome)}
            </div>
          </div>
        </article>`;
    }).join("")}</div>`;
  }

  function renderMetrics() {
    const paid = DATA.budget.filter(b => b.status === "paid").reduce((a, b) => a + b.cost, 0);
    const planned = DATA.budget.filter(b => b.status === "planned").reduce((a, b) => a + b.cost, 0);
    const future = DATA.budget.filter(b => b.status === "future").reduce((a, b) => a + b.cost, 0);
    const stLbl = { paid: "已支付", planned: "本次林知夏待付", future: "后续规划" };
    const stCls = { paid: "st-done", planned: "st-waiting", future: "st-todo" };

    return `
      <div class="two-col">
        <div class="card-panel">
          <h3>门禁 2 验收进度（进入阶段 3 的唯一门槛）</h3>
          ${DATA.gates.map(g => `
            <div class="gate-item">
              <div class="gate-line">
                <span>${esc(g.name)}</span>
                <span style="color:${g.status === "pass" ? "#2B6A4A" : "#C2412D"}">${g.progress}%</span>
              </div>
              <div class="track"><div class="fill" style="width:${g.progress}%;background:${g.status === "pass" ? "#2B6A4A" : "#C2412D"}"></div></div>
              <div class="gate-sub">${esc(g.note)}</div>
            </div>`).join("")}
        </div>

        <div class="card-panel">
          <h3>500 局无头平衡压测（${esc(DATA.meta.latestCommit)} 实测）</h3>
          ${DATA.balance.groups.map(b => `
            <div class="gate-item">
              <div class="gate-line">
                <span>${esc(b.label)}</span>
                <span><strong>${b.rate.toFixed(1)}%</strong> <span style="color:#857E78;font-weight:500;">(目标 ${esc(b.target)})</span></span>
              </div>
              <div class="track"><div class="fill" style="width:${b.rate}%;background:${b.color}"></div></div>
            </div>`).join("")}
          <div style="margin-top:16px;font-size:12.5px;font-weight:700;color:#524D49;">C 组老手 100 局三路线胜负占比</div>
          <div class="stacked">
            ${DATA.balance.cRoutes.map(r => `<div class="seg" style="width:${r.count}%;background:${r.color}">${r.count}%</div>`).join("")}
          </div>
          <div class="legend">
            ${DATA.balance.cRoutes.map(r => `<span><span style="display:inline-block;width:9px;height:9px;border-radius:3px;background:${r.color};margin-right:5px;"></span>${esc(r.label)} ${r.count}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="card-panel">
        <h3>3D 商用资产与外包改模账本</h3>
        <div class="budget-summary">
          <div class="bs-box"><div class="bs-label">已实际支出（2 套商用底模）</div><div class="bs-num" style="color:#2B6A4A">¥${paid.toFixed(2)}</div></div>
          <div class="bs-box"><div class="bs-label">林知夏金丝雀待付（配件 + nikome）</div><div class="bs-num" style="color:#B07219">¥${planned.toFixed(0)}</div></div>
          <div class="bs-box"><div class="bs-label">远期预留（男主底模 Noa）</div><div class="bs-num" style="color:#524D49">¥${future.toFixed(0)}</div></div>
        </div>
        <table class="ledger">
          <thead><tr><th>支出项</th><th>状态</th><th>说明</th><th class="num">金额 (RMB)</th></tr></thead>
          <tbody>
            ${DATA.budget.map(b => `
              <tr>
                <td>${esc(b.item)}</td>
                <td><span class="tag ${stCls[b.status]}">${stLbl[b.status]}</span></td>
                <td style="color:#857E78;">${esc(b.note)}</td>
                <td class="num">¥${b.cost.toFixed(2)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }

  function openDrawer(taskId) {
    const t = DATA.tasks.find(x => x.id === taskId);
    if (!t) return;
    const s = sessionMap[t.session];
    const p = PRIO_META[t.priority];
    const st = STATUS_META[t.status];
    $("drawer-id").textContent = `${t.id} · 更新于 ${t.updated}`;
    $("drawer-title").textContent = t.title;
    $("drawer-tags").innerHTML = `
      <span class="tag ${p.cls}">${p.label}</span>
      <span class="tag ${st.cls}">${st.label}</span>
      <span class="tag" style="background:#F2F0EC;color:${s.color}"><span class="session-dot" style="background:${s.color};width:6px;height:6px;"></span>${esc(s.name)}</span>`;
    $("drawer-body").innerHTML = `
      <div class="drawer-block"><div class="drawer-block-label">任务详情</div>${esc(t.summary)}</div>
      <div class="drawer-block"><div class="drawer-block-label">关键交付物 / 关联记录</div>${esc(t.deliverable)}</div>
      <div class="drawer-block" style="background:#ECF6F0;border-color:rgba(43,106,74,0.18);color:#1F4E36;">
        <div class="drawer-block-label" style="color:#2B6A4A;">下一步行动建议</div>${esc(t.nextStep)}
      </div>`;
    $("drawer-backdrop").classList.add("open");
  }

  function bindDynamicEvents() {
    document.querySelectorAll("[data-task]").forEach(el => {
      el.onclick = () => openDrawer(el.dataset.task);
    });
    document.querySelectorAll("[data-jump-session]").forEach(el => {
      el.onclick = () => {
        state.sessionFilter = el.dataset.jumpSession;
        state.view = "board";
        render();
      };
    });
    const jh = $("jump-history");
    if (jh) jh.onclick = () => { state.view = "history"; render(); };

    const ps = $("prio-seg");
    if (ps) ps.querySelectorAll("[data-prio]").forEach(b => {
      b.onclick = () => { state.prioFilter = b.dataset.prio; render(); };
    });
    const ls = $("layout-seg");
    if (ls) ls.querySelectorAll("[data-layout]").forEach(b => {
      b.onclick = () => { state.boardLayout = b.dataset.layout; render(); };
    });
    const td = $("toggle-done");
    if (td) td.onclick = () => { state.showDone = !state.showDone; render(); };
  }

  function render() {
    renderRail();
    const sObj = state.sessionFilter !== "ALL" ? sessionMap[state.sessionFilter] : null;
    const titles = {
      overview: ["总览与推进焦点", "一眼掌握全局硬门禁、当前最优先未完成事项与各 AI 会话健康度"],
      board: [sObj ? sObj.name : "全会话任务看板", sObj ? sObj.desc : "默认折叠已完成归档，聚焦当前待推事项；支持随时展开查看历史完成项"],
      history: [sObj ? `${sObj.name} · 历史轨迹` : "项目历史轨迹", "按日期倒序记录全部核心提交、外包排期与美术封版里程碑"],
      revisions: [sObj ? `${sObj.name} · 返修与避坑` : "返修与避坑档案", "按「问题诱因 → 排查迭代 → 沉淀定案」结构复盘每一次关键纠偏"],
      metrics: ["门禁验收与成本账本", "实时核对阶段 2 门禁完成度、400 局数值分布与 3D 外包投入"]
    };
    $("page-title").textContent = titles[state.view][0];
    $("page-desc").textContent = titles[state.view][1];

    let html = "";
    if (state.view === "overview") html = renderOverview();
    else if (state.view === "board") html = renderBoard();
    else if (state.view === "history") html = renderHistory();
    else if (state.view === "revisions") html = renderRevisions();
    else if (state.view === "metrics") html = renderMetrics();

    $("view-root").innerHTML = html;
    bindDynamicEvents();
  }

  $("search-input").oninput = (e) => {
    state.query = e.target.value;
    render();
  };
  $("drawer-close").onclick = () => $("drawer-backdrop").classList.remove("open");
  $("drawer-backdrop").onclick = (e) => {
    if (e.target === $("drawer-backdrop")) $("drawer-backdrop").classList.remove("open");
  };

  render();
})();
