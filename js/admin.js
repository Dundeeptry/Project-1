(function () {
  const store = window.StudySpotStore;
  if (!store) return;

  const MODEL_LABELS = {
    study_hub: 'Study Hub · Mua thời gian',
    library: 'Thư viện / Khu tự học',
    study_cafe: 'Study Cafe tách khu',
  };

  const OUTLET_LABELS = {
    all_tables: 'Mọi bàn đều có ổ cắm',
    most_tables: 'Đa số bàn có ổ cắm',
    wall_only: 'Ổ cắm theo vách tường',
  };

  let activeTab = 'pending';
  let toastTimer = null;

  const els = {
    toast: document.getElementById('admin-toast'),
    pageTitle: document.getElementById('admin-page-title'),
    pageSub: document.getElementById('admin-page-sub'),
    approvedSub: document.getElementById('approved-sub'),
    rejectedSub: document.getElementById('rejected-sub'),
    kpiGrid: document.getElementById('kpi-grid'),
    kpiCardMods: document.getElementById('kpi-card-mods'),
    tabMods: document.getElementById('tab-mods'),
    dashboard: document.getElementById('admin-dashboard'),
    roleBadge: document.getElementById('session-role-badge'),
    sessionName: document.getElementById('session-name'),
    sessionEmail: document.getElementById('session-email'),
    sessionDesc: document.getElementById('session-desc'),
    logoutBtn: document.getElementById('logout-btn'),
    kpiPending: document.getElementById('kpi-pending'),
    kpiApproved: document.getElementById('kpi-approved'),
    kpiRejected: document.getElementById('kpi-rejected'),
    kpiMods: document.getElementById('kpi-mods'),
    tabCounts: {
      pending: document.getElementById('tab-count-pending'),
      approved: document.getElementById('tab-count-approved'),
      rejected: document.getElementById('tab-count-rejected'),
      mods: document.getElementById('tab-count-mods'),
    },
    tabs: Array.from(document.querySelectorAll('.admin-tab')),
    panels: {
      pending: document.getElementById('panel-pending'),
      approved: document.getElementById('panel-approved'),
      rejected: document.getElementById('panel-rejected'),
      mods: document.getElementById('panel-mods'),
    },
    pendingList: document.getElementById('pending-list'),
    approvedSearch: document.getElementById('approved-search'),
    approvedModelFilter: document.getElementById('approved-model-filter'),
    approvedTbody: document.getElementById('approved-tbody'),
    openAddSpaceBtn: document.getElementById('open-add-space-btn'),
    rejectedList: document.getElementById('rejected-list'),
    modsLockedNotice: document.getElementById('mods-locked-notice'),
    modsAdminContent: document.getElementById('mods-admin-content'),
    addModForm: document.getElementById('add-mod-form'),
    modsTbody: document.getElementById('mods-tbody'),
    resetDemoBtn: document.getElementById('reset-demo-btn'),
    editDialog: document.getElementById('edit-space-dialog'),
    editForm: document.getElementById('edit-space-form'),
    addDialog: document.getElementById('add-space-dialog'),
    addForm: document.getElementById('add-space-form'),
  };

  function showToast(message, isError = false) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.toggle('is-error', isError);
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3600);
  }

  function currentSession() {
    return store.getValidSession();
  }

  function redirectToLogin(reason = 'auth') {
    window.location.replace(`./login.html?reason=${encodeURIComponent(reason)}`);
  }

  function renderDashboard() {
    const session = currentSession();
    if (!session) {
      redirectToLogin('auth');
      return;
    }

    els.dashboard.hidden = false;

    const isAdmin = session.role === 'admin';
    if (els.pageTitle) {
      els.pageTitle.textContent = isAdmin ? 'Cổng Quản trị (Admin)' : 'Cổng Kiểm duyệt (Moderator)';
    }
    if (els.pageSub) {
      els.pageSub.textContent = isAdmin
        ? 'Toàn quyền duyệt đề xuất, quản lý địa điểm hiển thị và đội ngũ kiểm duyệt viên.'
        : 'Duyệt các đề xuất không gian học tập từ cộng đồng và cập nhật giá/giờ mở cửa tham khảo.';
    }
    if (els.approvedSub) {
      els.approvedSub.textContent = isAdmin
        ? 'Thêm mới, sửa giá/giờ mở cửa/website hoặc xóa địa điểm khỏi danh sách công khai.'
        : 'Cập nhật giá tham khảo, giờ mở cửa, website hoặc xóa địa điểm đã đóng cửa.';
    }
    if (els.rejectedSub) {
      els.rejectedSub.textContent = isAdmin
        ? 'Lưu lịch sử lý do từ chối; có thể đưa lại vào hàng đợi Pending hoặc xóa vĩnh viễn.'
        : 'Lịch sử các đề xuất đã từ chối do chưa đạt tiêu chí giữ yên tĩnh.';
    }

    els.roleBadge.textContent = isAdmin ? 'ADMIN' : 'MOD';
    els.roleBadge.className = `role-badge ${isAdmin ? 'role-badge-admin' : 'role-badge-mod'}`;
    if (els.sessionName) {
      els.sessionName.textContent = session.name || (isAdmin ? 'Quản trị viên' : 'Kiểm duyệt viên');
    }
    els.sessionEmail.textContent = session.email;
    els.sessionDesc.textContent = isAdmin
      ? 'Toàn quyền kiểm duyệt, thêm/xóa địa điểm, khôi phục bản ghi và quản lý tài khoản Mod.'
      : 'Được phép duyệt/từ chối Pending, cập nhật thông tin và xóa địa điểm ngừng hoạt động.';

    els.openAddSpaceBtn.hidden = !store.can(session.role, 'create_space');
    els.resetDemoBtn.hidden = !store.can(session.role, 'reset_demo');
    const canManageMods = store.can(session.role, 'manage_mods');
    if (els.tabMods) els.tabMods.hidden = !canManageMods;
    if (els.kpiCardMods) els.kpiCardMods.hidden = !canManageMods;
    if (els.kpiGrid) els.kpiGrid.classList.toggle('kpi-grid-3', !canManageMods);
    els.modsLockedNotice.hidden = true;
    els.modsAdminContent.hidden = !canManageMods;
    if (!canManageMods && activeTab === 'mods') {
      switchTab('pending');
    }

    renderAll();
  }

  function renderKpis(pending, approved, rejected, mods) {
    const activeMods = mods.filter(m => m.active).length;
    els.kpiPending.textContent = String(pending.length);
    els.kpiApproved.textContent = String(approved.length);
    els.kpiRejected.textContent = String(rejected.length);
    els.kpiMods.textContent = String(activeMods);

    els.tabCounts.pending.textContent = String(pending.length);
    els.tabCounts.approved.textContent = String(approved.length);
    els.tabCounts.rejected.textContent = String(rejected.length);
    els.tabCounts.mods.textContent = String(mods.length);
  }

  function renderPending(pending, session) {
    if (pending.length === 0) {
      els.pendingList.innerHTML = `
        <div class="empty-state">
          <h3>Không còn đề xuất nào đang chờ duyệt</h3>
          <p>Mọi đề xuất mới gửi từ trang Đóng góp địa điểm sẽ tự động xuất hiện tại đây.</p>
          <a class="btn btn-sm btn-primary" href="./contribute.html">Mở trang Đóng góp</a>
        </div>`;
      return;
    }

    const canApprove = store.can(session.role, 'approve_pending');
    const canReject = store.can(session.role, 'reject_pending');

    els.pendingList.innerHTML = pending.map(item => {
      const safeWeb = store.sanitizeHttpUrl(item.websiteUrl);
      const safeMaps = store.sanitizeHttpUrl(item.googleMapsUrl);
      const perks = (item.specialPerks || []).map(p => `<span class="chip chip-perk">${store.escapeHtml(p)}</span>`).join('');
      const quietTag = item.confirmQuietPolicy
        ? '<span class="status-pill status-ok">✓ Đã xác nhận nội quy yên tĩnh</span>'
        : '<span class="status-pill status-warn">! Chưa xác nhận nội quy yên tĩnh</span>';

      return `
        <article class="pending-card" data-id="${store.escapeHtml(item.id)}">
          <div class="pending-card-head">
            <div>
              <div class="pending-tags">
                <span class="chip">${store.escapeHtml(MODEL_LABELS[item.spaceModel] || item.spaceModel)}</span>
                ${quietTag}
              </div>
              <h3>${store.escapeHtml(item.name)}</h3>
              <p class="card-meta">${store.escapeHtml(item.address)}</p>
            </div>
            <span class="price-tag">${store.escapeHtml(store.formatVnd(item.minSessionPriceVnd))}</span>
          </div>

          <div class="pending-meta-grid">
            <span><strong>Giờ mở cửa:</strong> ${store.escapeHtml(item.openHours || 'Chưa rõ')}</span>
            <span><strong>Ổ cắm:</strong> ${store.escapeHtml(OUTLET_LABELS[item.outletsLevel] || item.outletsLevel)}</span>
            <span><strong>Học nhóm:</strong> ${item.groupSupport ? 'Có khu tách biệt' : 'Chỉ tự học cá nhân'}</span>
            <span><strong>Người gửi:</strong> ${store.escapeHtml(item.contributorEmail || 'Ẩn danh')} (${store.escapeHtml(item.submittedAt || '')})</span>
          </div>

          ${perks ? `<div class="chips-row">${perks}</div>` : ''}
          ${item.peakNotes ? `<p class="pending-notes"><strong>Ghi chú:</strong> ${store.escapeHtml(item.peakNotes)}</p>` : ''}

          <div class="pending-links">
            ${safeWeb ? `<a href="${store.escapeHtml(safeWeb)}" target="_blank" rel="noopener noreferrer">Website quán ↗</a>` : '<span class="muted-text">Chưa có website riêng</span>'}
            ${safeMaps ? `<a href="${store.escapeHtml(safeMaps)}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>` : ''}
          </div>

          <div class="pending-actions">
            <input
              type="text"
              class="reject-reason-input"
              data-reason-for="${store.escapeHtml(item.id)}"
              placeholder="Lý do từ chối (nếu không duyệt)..."
              aria-label="Lý do từ chối ${store.escapeHtml(item.name)}"
            >
            <div class="pending-btns">
              <button class="btn btn-sm btn-primary" type="button" data-action="approve" data-id="${store.escapeHtml(item.id)}" ${canApprove ? '' : 'disabled'}>✓ Duyệt công khai</button>
              <button class="btn btn-sm btn-danger" type="button" data-action="reject" data-id="${store.escapeHtml(item.id)}" ${canReject ? '' : 'disabled'}>✕ Từ chối</button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function renderApproved(approved, session) {
    const query = String(els.approvedSearch.value || '').trim().toLowerCase();
    const modelFilter = els.approvedModelFilter.value;
    const canEdit = store.can(session.role, 'edit_space');
    const canDelete = store.can(session.role, 'delete_space');

    const filtered = approved.filter(space => {
      if (modelFilter !== 'all' && space.spaceModel !== modelFilter) return false;
      if (!query) return true;
      const districts = (space.branches || []).map(b => b.district).join(' ');
      return `${space.name} ${districts}`.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
      els.approvedTbody.innerHTML = '<tr><td colspan="7" class="empty-cell">Không có địa điểm phù hợp bộ lọc.</td></tr>';
      return;
    }

    els.approvedTbody.innerHTML = filtered.map(space => {
      const branches = space.branches || [];
      const firstBranch = branches[0] || {};
      const branchSummary = branches.length > 1
        ? `${branches.length} cơ sở (${branches.map(b => b.district).join(' · ')})`
        : (firstBranch.district || 'TP.HCM');
      const safeWeb = store.sanitizeHttpUrl(space.websiteUrl);

      return `
        <tr>
          <td>
            <strong>${store.escapeHtml(space.name)}</strong><br>
            <span class="price-unit">${store.escapeHtml(branchSummary)}</span>
          </td>
          <td>${store.escapeHtml(MODEL_LABELS[space.spaceModel] || space.spaceModel)}</td>
          <td class="price-cell">${store.escapeHtml(store.formatVnd(space.minSessionPriceVnd))}</td>
          <td>${store.escapeHtml(firstBranch.openHours || '—')}</td>
          <td>${safeWeb ? `<a href="${store.escapeHtml(safeWeb)}" target="_blank" rel="noopener noreferrer">${store.escapeHtml(safeWeb.replace(/^https?:\/\//, ''))} ↗</a>` : '<span class="muted-text">Chưa có</span>'}</td>
          <td><span class="status-pill status-ok">${store.escapeHtml(space.surveyUpdatedAt || '—')}</span></td>
          <td class="table-actions">
            <button class="btn btn-sm btn-secondary" type="button" data-action="edit" data-id="${store.escapeHtml(space.id)}" ${canEdit ? '' : 'disabled'}>Sửa giá</button>
            ${canDelete ? `<button class="btn btn-sm btn-danger" type="button" data-action="delete-space" data-id="${store.escapeHtml(space.id)}">Xóa</button>` : ''}
          </td>
        </tr>`;
    }).join('');
  }

  function renderRejected(rejected, session) {
    if (rejected.length === 0) {
      els.rejectedList.innerHTML = `
        <div class="empty-state">
          <h3>Chưa có đề xuất nào bị từ chối</h3>
          <p>Các đề xuất không đạt tiêu chí yên tĩnh sẽ được lưu lại lý do ở đây.</p>
        </div>`;
      return;
    }

    const canRestore = store.can(session.role, 'restore_rejected');
    const canDelete = store.can(session.role, 'delete_rejected');

    els.rejectedList.innerHTML = rejected.map(item => `
      <article class="pending-card is-rejected">
        <div class="pending-card-head">
          <div>
            <div class="pending-tags">
              <span class="status-pill status-danger">Đã từ chối (${store.escapeHtml(item.rejectedAt || '')})</span>
              <span class="chip">${store.escapeHtml(MODEL_LABELS[item.spaceModel] || item.spaceModel)}</span>
            </div>
            <h3>${store.escapeHtml(item.name)}</h3>
            <p class="card-meta">${store.escapeHtml(item.address)}</p>
          </div>
        </div>
        <p class="pending-notes"><strong>Lý do từ chối:</strong> ${store.escapeHtml(item.rejectReason || 'Chưa ghi rõ')}</p>
        <div class="pending-actions">
          <span class="muted-text">Người xử lý: <strong>${store.escapeHtml(String(item.rejectedBy || 'mod').toUpperCase())}</strong></span>
          ${(canRestore || canDelete) ? `<div class="pending-btns">
            ${canRestore ? `<button class="btn btn-sm btn-secondary" type="button" data-action="restore" data-id="${store.escapeHtml(item.id)}">↺ Đưa lại Pending</button>` : ''}
            ${canDelete ? `<button class="btn btn-sm btn-danger" type="button" data-action="delete-rejected" data-id="${store.escapeHtml(item.id)}">Xóa vĩnh viễn</button>` : ''}
          </div>` : ''}
        </div>
      </article>
    `).join('');
  }

  function renderMods(mods, session) {
    if (!store.can(session.role, 'manage_mods')) return;
    if (mods.length === 0) {
      els.modsTbody.innerHTML = '<tr><td colspan="6" class="empty-cell">Chưa có tài khoản kiểm duyệt viên nào.</td></tr>';
      return;
    }
    els.modsTbody.innerHTML = mods.map(mod => `
      <tr>
        <td><strong>${store.escapeHtml(mod.name)}</strong></td>
        <td>${store.escapeHtml(mod.email)}</td>
        <td>${store.escapeHtml(mod.area || 'Toàn khu vực')}</td>
        <td>${Number(mod.reviewedCount) || 0} lượt</td>
        <td>
          <span class="status-pill ${mod.active ? 'status-ok' : 'status-warn'}">
            ${mod.active ? 'Hoạt động' : 'Tạm khóa'}
          </span>
        </td>
        <td class="table-actions">
          <button class="btn btn-sm btn-secondary" type="button" data-action="toggle-mod" data-id="${store.escapeHtml(mod.id)}">
            ${mod.active ? 'Tạm khóa' : 'Mở lại'}
          </button>
          <button class="btn btn-sm btn-danger" type="button" data-action="delete-mod" data-id="${store.escapeHtml(mod.id)}">Gỡ quyền</button>
        </td>
      </tr>
    `).join('');
  }

  function renderAll() {
    const session = currentSession();
    if (!session) return;
    const pending = store.getPending();
    const approved = store.getApproved();
    const rejected = store.getRejected();
    const mods = store.getMods();

    renderKpis(pending, approved, rejected, mods);
    renderPending(pending, session);
    renderApproved(approved, session);
    renderRejected(rejected, session);
    renderMods(mods, session);
    store.syncNavBadge(document);
  }

  function switchTab(tabKey) {
    activeTab = tabKey;
    els.tabs.forEach(tab => {
      const selected = tab.dataset.tab === tabKey;
      tab.setAttribute('aria-selected', String(selected));
      tab.classList.toggle('is-active', selected);
    });
    Object.entries(els.panels).forEach(([key, panel]) => {
      panel.hidden = key !== tabKey;
    });
  }

  function openEditDialog(spaceId) {
    const space = store.getApproved().find(s => s.id === spaceId);
    if (!space) return;
    document.getElementById('edit-space-id').value = space.id;
    document.getElementById('edit-space-name').value = space.name;
    document.getElementById('edit-space-price').value = String(space.minSessionPriceVnd || 0);
    document.getElementById('edit-space-updated').value = space.surveyUpdatedAt || '2026-12';
    document.getElementById('edit-space-hours').value = (space.branches && space.branches[0] && space.branches[0].openHours) || '';
    document.getElementById('edit-space-website').value = space.websiteUrl || '';
    els.editDialog.showModal();
  }

  // Events: Auth guard & logout
  els.logoutBtn.addEventListener('click', () => {
    store.clearSession();
    window.location.href = './login.html';
  });

  // Events: Tabs
  els.tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Events: Filters in Approved
  els.approvedSearch.addEventListener('input', () => renderAll());
  els.approvedModelFilter.addEventListener('change', () => renderAll());

  // Events: Dialog close buttons
  document.querySelectorAll('[data-close-dialog]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dlg = document.getElementById(btn.dataset.closeDialog);
      if (dlg) dlg.close();
    });
  });

  // Events: Delegated actions
  els.dashboard.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const session = currentSession();
    if (!session) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;

    try {
      if (action === 'approve') {
        const space = store.approvePending(session.role, id, session.email);
        showToast(`Đã duyệt công khai "${space.name}".`);
        renderAll();
      } else if (action === 'reject') {
        const input = els.pendingList.querySelector(`input[data-reason-for="${CSS.escape(id)}"]`);
        const reason = input ? input.value : '';
        const item = store.rejectPending(session.role, id, reason, session.email);
        showToast(`Đã từ chối "${item.name}".`);
        renderAll();
      } else if (action === 'edit') {
        openEditDialog(id);
      } else if (action === 'delete-space') {
        if (!window.confirm('Xác nhận xóa địa điểm này khỏi danh sách công khai?')) return;
        store.deleteSpace(session.role, id);
        showToast('Đã xóa địa điểm khỏi danh sách công khai.');
        renderAll();
      } else if (action === 'restore') {
        const restored = store.restoreRejected(session.role, id);
        showToast(`Đã đưa "${restored.name}" trở lại hàng đợi Pending.`);
        renderAll();
      } else if (action === 'delete-rejected') {
        if (!window.confirm('Xóa vĩnh viễn bản ghi đã từ chối này?')) return;
        store.deleteRejected(session.role, id);
        showToast('Đã xóa vĩnh viễn bản ghi.');
        renderAll();
      } else if (action === 'toggle-mod') {
        const mod = store.toggleModStatus(session.role, id);
        showToast(`Đã chuyển trạng thái "${mod.name}" sang ${mod.active ? 'Hoạt động' : 'Tạm khóa'}.`);
        renderAll();
      } else if (action === 'delete-mod') {
        if (!window.confirm('Gỡ quyền kiểm duyệt viên này?')) return;
        store.deleteMod(session.role, id);
        showToast('Đã gỡ quyền kiểm duyệt viên.');
        renderAll();
      }
    } catch (err) {
      showToast(err.message || 'Không thể thực hiện thao tác.', true);
    }
  });

  // Events: Edit space submit
  els.editForm.addEventListener('submit', e => {
    e.preventDefault();
    const session = currentSession();
    if (!session) return;
    try {
      const id = document.getElementById('edit-space-id').value;
      const updated = store.updateSpace(session.role, id, {
        name: document.getElementById('edit-space-name').value,
        minSessionPriceVnd: Number(document.getElementById('edit-space-price').value),
        surveyUpdatedAt: document.getElementById('edit-space-updated').value,
        openHours: document.getElementById('edit-space-hours').value,
        websiteUrl: document.getElementById('edit-space-website').value,
      });
      els.editDialog.close();
      showToast(`Đã cập nhật thông tin "${updated.name}".`);
      renderAll();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Events: Add space
  els.openAddSpaceBtn.addEventListener('click', () => {
    els.addForm.reset();
    els.addDialog.showModal();
  });

  els.addForm.addEventListener('submit', e => {
    e.preventDefault();
    const session = currentSession();
    if (!session) return;
    try {
      const created = store.createApprovedSpace(session.role, {
        name: document.getElementById('add-space-name').value,
        spaceModel: document.getElementById('add-space-model').value,
        address: document.getElementById('add-space-address').value,
        minSessionPriceVnd: Number(document.getElementById('add-space-price').value),
        openHours: document.getElementById('add-space-hours').value,
        websiteUrl: document.getElementById('add-space-website').value,
        specialPerks: document.getElementById('add-space-perks').value,
        outletsLevel: 'all_tables',
        groupSupport: true,
        confirmQuietPolicy: true,
      });
      els.addDialog.close();
      showToast(`Đã thêm công khai "${created.name}".`);
      renderAll();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Events: Add mod
  els.addModForm.addEventListener('submit', e => {
    e.preventDefault();
    const session = currentSession();
    if (!session) return;
    try {
      const mod = store.addMod(session.role, {
        name: document.getElementById('mod-name').value,
        email: document.getElementById('mod-email').value,
        password: document.getElementById('mod-password').value,
        area: document.getElementById('mod-area').value,
      });
      els.addModForm.reset();
      showToast(`Đã thêm kiểm duyệt viên "${mod.name}".`);
      renderAll();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Events: Reset demo data
  els.resetDemoBtn.addEventListener('click', () => {
    const session = currentSession();
    if (!session) return;
    if (!window.confirm('Khôi phục toàn bộ dữ liệu mẫu (Approved / Pending / Rejected / Mods)?')) return;
    try {
      store.resetAll(session.role);
      showToast('Đã khôi phục dữ liệu mẫu ban đầu.');
      renderAll();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Init
  const initialSession = store.requireAuth({ allowedRoles: ['admin', 'mod'] });
  if (!initialSession) return;
  store.syncNavAuth(document);
  switchTab('pending');
  renderDashboard();
}());
