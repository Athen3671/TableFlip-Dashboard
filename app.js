(function () {
  const DATA = window.TABLEFLIP_DASHBOARD;
  const sessionMap = Object.fromEntries(DATA.sessions.map(s => [s.id, s]));

  const STATUS_META = {
    todo: { label: "待启动", cls: "st-todo" },
    in_progress: { label: "进行中", cls: "st-in_progress" },
    waiting: { label: "等待排期/交付", cls: "st-waiting" },
    done: { label: "已完成", cls: "st-done" }
  };

  const PRIORITY_META = {
    P0: "P0 核心主线",
    P1: "P1 高价值",
    P2: "P2 常规推进",
    LONG: "长期积累"
  };

  const state = {
    tab: "board",
    boardMode: "session", // 'session' | 'status'
    filterSession: "ALL",
    filterPriority: "ALL",
    filterStatus: "ALL",
    query: ""
  };

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHeader() {
    $("proj-title").textContent = DATA.meta.projectName;
    $("proj-sub").textContent = DATA.meta.subtitle;
    $("meta-pills").innerHTML = [
      `📍 ${DATA.meta.stage}`,
      `🌿 分支：${DATA.meta.branch}`,
      `🔖 已审计最新提交：${DATA.meta.latestCommit}`
    ].map(t => `<span class="meta-pill">${esc(t)}</span>`).join("");
    $("last-updated").textContent = `最后同步：${DATA.meta.lastUpdated}`;
    $("repo-link").href = DATA.meta.repoUrl;
  }

  function renderKPIs() {
    const today = new Date();
    $("kpi-grid").innerHTML = DATA.kpis.map(k => {
      let sub = k.sub;
      if (k.countdownDate) {
        const target = new Date(k.countdownDate + "T00:00:00");
        const days = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
        if (days > 0) sub += `（距开工约 ${days} 天）`;
        else if (days === 0) sub += "（今日开工！）";
      }
      return `
        <div class="kpi-card ${esc(k.tone)}">
          <div class="kpi-label">${esc(k.label)}</div>
          <div class="kpi-value">${esc(k.value)}</div>
          <div class="kpi-sub">${esc(sub)}</div>
        </div>`;
    }).join("");
  }

  function filteredTasks() {
    const q = state.query.trim().toLowerCase();
    return DATA.tasks.filter(t => {
      if (state.filterSession !== "ALL" && t.session !== state.filterSession) return false;
      if (state.filterPriority !== "ALL" && t.priority !== state.filterPriority) return false;
      if (state.filterStatus !== "ALL" && t.status !== state.filterStatus) return false;
      if (q) {
        const hay = `${t.id} ${t.title} ${t.summary} ${t.deliverable} ${sessionMap[t.session]?.name || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTaskCard(t, showSessionChip) {
    const s = sessionMap[t.session];
    const st = STATUS_META[t.status] || { label: t.status, cls: "st-todo" };
    return `
      <div class="task-card ${t.status === "done" ? "is-done" : ""}" style="border-left-color:${s.color}" data-task-id="${esc(t.id)}">
        <div class="card-top">
          <div class="badges">
            <span class="badge p-${esc(t.priority)}">${esc(PRIORITY_META[t.priority] || t.priority)}</span>
            <span class="badge ${st.cls}">${esc(st.label)}</span>
            ${showSessionChip ? `<span class="badge" style="background:#F3EFE9;color:${s.color}">${s.icon} ${esc(s.name)}</span>` : ""}
          </div>
          <span class="task-id">${esc(t.id)}</span>
        </div>
        <div class="task-title">${esc(t.title)}</div>
        <div class="task-summary">${esc(t.summary)}</div>
        <div class="task-foot">
          <span class="deliverable-tag" title="${esc(t.deliverable)}">📦 ${esc(t.deliverable)}</span>
          <span>${esc(t.updated)}</span>
        </div>
      </div>`;
  }

  function renderFilters() {
    const sessionChips = [
      { id: "ALL", label: "全部会话" },
      ...DATA.sessions.map(s => ({ id: s.id, label: `${s.icon} ${s.name}` }))
    ];
    const prioChips = [
      { id: "ALL", label: "全部" },
      { id: "P0", label: "P0" },
      { id: "P1", label: "P1" },
      { id: "P2", label: "P2" },
      { id: "LONG", label: "长期" }
    ];
    const statusChips = [
      { id: "ALL", label: "全部" },
      { id: "todo", label: "待启动" },
      { id: "in_progress", label: "进行中" },
      { id: "waiting", label: "等待中" },
      { id: "done", label: "已完成" }
    ];

    $("filter-bar").innerHTML = `
      <div class="filter-group">
        <span class="filter-label">会话：</span>
        ${sessionChips.map(c => `<button class="chip ${state.filterSession === c.id ? "active" : ""}" data-f-session="${esc(c.id)}">${esc(c.label)}</button>`).join("")}
      </div>
      ${state.tab === "board" ? `
      <div class="filter-group">
        <span class="filter-label">优先级：</span>
        ${prioChips.map(c => `<button class="chip ${state.filterPriority === c.id ? "active" : ""}" data-f-prio="${esc(c.id)}">${esc(c.label)}</button>`).join("")}
      </div>
      <div class="filter-group">
        <span class="filter-label">状态：</span>
        ${statusChips.map(c => `<button class="chip ${state.filterStatus === c.id ? "active" : ""}" data-f-status="${esc(c.id)}">${esc(c.label)}</button>`).join("")}
      </div>` : ""}
      <input class="search-box" id="search-input" type="search" placeholder="搜索任务、提交号或关键词…" value="${esc(state.query)}" />
    `;

    $("filter-bar").querySelectorAll("[data-f-session]").forEach(btn => {
      btn.onclick = () => { state.filterSession = btn.dataset.fSession; renderMain(); };
    });
    $("filter-bar").querySelectorAll("[data-f-prio]").forEach(btn => {
      btn.onclick = () => { state.filterPriority = btn.dataset.fPrio; renderMain(); };
    });
    $("filter-bar").querySelectorAll("[data-f-status]").forEach(btn => {
      btn.onclick = () => { state.filterStatus = btn.dataset.fStatus; renderMain(); };
    });
    $("search-input").oninput = (e) => {
      state.query = e.target.value;
      renderContentOnly();
    };
  }

  function renderBoard() {
    const tasks = filteredTasks();
    if (!tasks.length) {
      return `<div class="empty-state">当前筛选条件下暂无任务，试试切换“全部”或清空搜索词。</div>`;
    }

    if (state.boardMode === "status") {
      const order = ["todo", "in_progress", "waiting", "done"];
      return `<div class="kanban-cols">${order.map(st => {
        const list = tasks.filter(t => t.status === st);
        return `
          <div class="kanban-col">
            <div class="kanban-col-head">
              <span>${STATUS_META[st].label}</span>
              <span class="badge ${STATUS_META[st].cls}">${list.length}</span>
            </div>
            <div class="kanban-col-list">
              ${list.length ? list.map(t => renderTaskCard(t, true)).join("") : `<div style="font-size:12px;color:#998E86;text-align:center;padding:18px 0;">暂无</div>`}
            </div>
          </div>`;
      }).join("")}</div>`;
    }

    return DATA.sessions.map(s => {
      const list = tasks.filter(t => t.session === s.id);
      if (!list.length) return "";
      const activeCount = list.filter(t => t.status !== "done").length;
      const doneCount = list.filter(t => t.status === "done").length;
      return `
        <section class="swimlane">
          <div class="swimlane-head">
            <div>
              <div class="swimlane-title">
                <span class="session-dot" style="background:${s.color}"></span>
                <h2>${s.icon} ${esc(s.name)}</h2>
              </div>
              <div class="swimlane-desc">${esc(s.desc)}</div>
            </div>
            <div class="swimlane-stats">
              <span class="badge st-in_progress">待推进 ${activeCount}</span>
              <span class="badge st-done">已完成 ${doneCount}</span>
            </div>
          </div>
          <div class="cards-grid">
            ${list.map(t => renderTaskCard(t, false)).join("")}
          </div>
        </section>`;
    }).join("");
  }

  function renderHistory() {
    const q = state.query.trim().toLowerCase();
    const list = DATA.history.filter(h => {
      if (state.filterSession !== "ALL" && h.session !== state.filterSession) return false;
      if (q && !`${h.title} ${h.detail} ${h.commit}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (!list.length) return `<div class="empty-state">暂无匹配的历史轨迹记录。</div>`;
    return `<div class="timeline">${list.map(h => {
      const s = sessionMap[h.session];
      return `
        <div class="tl-item">
          <span class="tl-dot" style="background:${s.color}"></span>
          <div class="tl-meta">
            <span>🕒 ${esc(h.date)}</span>
            <span class="commit-pill">${esc(h.commit)}</span>
            <span class="badge" style="background:#F3EFE9;color:${s.color}">${s.icon} ${esc(s.name)}</span>
          </div>
          <div class="tl-title">${esc(h.title)}</div>
          <div class="tl-detail">${esc(h.detail)}</div>
        </div>`;
    }).join("")}</div>`;
  }

  function renderRevisions() {
    const q = state.query.trim().toLowerCase();
    const list = DATA.revisions.filter(r => {
      if (state.filterSession !== "ALL" && r.session !== state.filterSession) return false;
      if (q && !`${r.title} ${r.problem} ${r.process} ${r.outcome}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (!list.length) return `<div class="empty-state">暂无匹配的返修记录。</div>`;
    return `<div class="rev-grid">${list.map(r => {
      const s = sessionMap[r.session];
      return `
        <article class="rev-card" style="border-top-color:${s.color}">
          <div class="rev-head">
            <div class="badges">
              <span class="badge p-P0">${esc(r.severity)}</span>
              <span class="badge" style="background:#F3EFE9;color:${s.color}">${s.icon} ${esc(s.name)}</span>
            </div>
            <span class="task-id">${esc(r.id)} · ${esc(r.date)}</span>
          </div>
          <div class="rev-title">${esc(r.title)}</div>
          <div class="rev-block"><strong>起因 / 问题：</strong>${esc(r.problem)}</div>
          <div class="rev-block"><strong>迭代与排查过程：</strong>${esc(r.process)}</div>
          <div class="rev-block rev-outcome"><strong>✅ 最终定案与经验：</strong>${esc(r.outcome)}</div>
        </article>`;
    }).join("")}</div>`;
  }

  function renderMetrics() {
    const paid = DATA.budget.filter(b => b.status === "paid").reduce((a, b) => a + b.cost, 0);
    const planned = DATA.budget.filter(b => b.status === "planned").reduce((a, b) => a + b.cost, 0);
    const future = DATA.budget.filter(b => b.status === "future").reduce((a, b) => a + b.cost, 0);
    const statusLabel = { paid: "已支付", planned: "本次林知夏待付", future: "后续规划" };
    const statusCls = { paid: "st-done", planned: "st-waiting", future: "st-todo" };

    return `
      <div class="two-col">
        <div class="panel">
          <h2>🛡️ 门禁 2 验收进度（进入阶段 3 的唯一门槛）</h2>
          ${DATA.gates.map(g => `
            <div class="gate-row">
              <div class="gate-top">
                <span>${g.status === "pass" ? "✅" : "⏳"} ${esc(g.name)}</span>
                <span>${g.progress}%</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${g.progress}%;background:${g.status === "pass" ? "#3E6B4F" : "#B44D36"}"></div>
              </div>
              <div class="gate-note">${esc(g.note)}</div>
            </div>`).join("")}
        </div>

        <div class="panel">
          <h2>📈 400 局无头压测与胜率分布（9c6ab5c 实测）</h2>
          ${DATA.balance.groups.map(b => `
            <div class="gate-row">
              <div class="gate-top">
                <span>${esc(b.label)}</span>
                <span><strong>${b.rate.toFixed(1)}%</strong>（目标 ${esc(b.target)}）</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${b.rate}%;background:${b.color}"></div>
              </div>
            </div>`).join("")}
          <div style="margin-top:16px;font-size:13px;font-weight:700;">C 组老手 100 局胜负路线占比</div>
          <div class="stacked-bar">
            ${DATA.balance.cRoutes.map(r => `<div class="stacked-seg" style="width:${r.count}%;background:${r.color}">${r.count}%</div>`).join("")}
          </div>
          <div class="legend-row">
            ${DATA.balance.cRoutes.map(r => `<span><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${r.color};margin-right:4px;"></span>${esc(r.label)} ${r.count} 局</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="panel">
        <h2>💰 3D 商用资产与改模外包账本（已付 ¥${paid.toFixed(2)} ｜ 林知夏待付 ¥${planned.toFixed(0)} ｜ 后续预留 ¥${future.toFixed(0)}）</h2>
        <table class="budget-table">
          <thead>
            <tr>
              <th>项目</th>
              <th>状态</th>
              <th>备注</th>
              <th class="num">金额 (RMB)</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.budget.map(b => `
              <tr>
                <td>${esc(b.item)}</td>
                <td><span class="badge ${statusCls[b.status]}">${statusLabel[b.status]}</span></td>
                <td style="color:#6E635D;">${esc(b.note)}</td>
                <td class="num">¥${b.cost.toFixed(2)}</td>
              </tr>`).join("")}
            <tr style="background:#FAF5EC;font-weight:700;">
              <td colspan="3">当前已锁定总投入（已购 2 素体 + 林知夏全套改模）</td>
              <td class="num">¥${(paid + planned).toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>`;
  }

  function bindTaskModal() {
    document.querySelectorAll("[data-task-id]").forEach(el => {
      el.onclick = () => {
        const t = DATA.tasks.find(x => x.id === el.dataset.taskId);
        if (!t) return;
        const s = sessionMap[t.session];
        const st = STATUS_META[t.status];
        $("modal-title").textContent = `${t.id} · ${t.title}`;
        $("modal-badges").innerHTML = `
          <span class="badge p-${esc(t.priority)}">${esc(PRIORITY_META[t.priority] || t.priority)}</span>
          <span class="badge ${st.cls}">${esc(st.label)}</span>
          <span class="badge" style="background:#F3EFE9;color:${s.color}">${s.icon} ${esc(s.name)}</span>`;
        $("modal-body").innerHTML = `
          <div class="modal-section"><strong>任务说明：</strong><br>${esc(t.summary)}</div>
          <div class="modal-section"><strong>交付物 / 记录：</strong><br>${esc(t.deliverable)}（更新于 ${esc(t.updated)}）</div>
          <div class="modal-section"><strong>下一步行动建议：</strong><br>${esc(t.nextStep)}</div>`;
        $("modal-backdrop").classList.add("open");
      };
    });
  }

  function renderContentOnly() {
    const viewToggle = $("view-toggle");
    const filterBar = $("filter-bar");
    viewToggle.style.display = state.tab === "board" ? "flex" : "none";
    filterBar.style.display = state.tab === "metrics" ? "none" : "flex";

    let html = "";
    if (state.tab === "board") html = renderBoard();
    else if (state.tab === "history") html = renderHistory();
    else if (state.tab === "revisions") html = renderRevisions();
    else if (state.tab === "metrics") html = renderMetrics();

    $("main-content").innerHTML = html;
    if (state.tab === "board") bindTaskModal();
  }

  function renderMain() {
    document.querySelectorAll("[data-tab]").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === state.tab);
    });
    document.querySelectorAll("[data-mode]").forEach(b => {
      b.classList.toggle("active", b.dataset.mode === state.boardMode);
    });
    renderFilters();
    renderContentOnly();
  }

  document.querySelectorAll("[data-tab]").forEach(b => {
    b.onclick = () => { state.tab = b.dataset.tab; renderMain(); };
  });
  document.querySelectorAll("[data-mode]").forEach(b => {
    b.onclick = () => { state.boardMode = b.dataset.mode; renderMain(); };
  });

  $("modal-close").onclick = () => $("modal-backdrop").classList.remove("open");
  $("modal-backdrop").onclick = (e) => {
    if (e.target === $("modal-backdrop")) $("modal-backdrop").classList.remove("open");
  };

  renderHeader();
  renderKPIs();
  renderMain();
})();
