(function () {
  const store = window.StudySpotStore;
  const grid = document.getElementById('spaces-grid');
  if (!store || !grid) return;

  const session = store.requireAuth();
  if (!session) return;
  store.syncNavAuth(document);

  const indexParams = new URLSearchParams(window.location.search);
  if (indexParams.get('reason') === 'forbidden') {
    const main = document.getElementById('catalog');
    if (main) {
      const warn = document.createElement('div');
      warn.className = 'locked-notice';
      warn.style.marginBottom = '20px';
      warn.textContent = 'Tài khoản Sinh viên không có quyền truy cập trang Quản trị & Kiểm duyệt.';
      main.prepend(warn);
    }
    try {
      window.history.replaceState(null, '', './index.html');
    } catch {
      // ignore on restricted file:// origins
    }
  }

  const searchForm = document.querySelector('.search-form');
  const searchInput = document.getElementById('search-input');
  const filterForm = document.getElementById('filter-form');
  const sortSelect = document.getElementById('sort-select');
  const countEl = document.querySelector('.results-count');
  const allModelPill = document.querySelector('label[for="f-model-all"] span');
  const emptyState = document.getElementById('index-empty-state');
  const emptyResetBtn = document.getElementById('empty-reset-btn');

  const MODEL_BADGES = {
    study_hub: 'Study Hub · Mua thời gian',
    library: 'Thư viện / Khu tự học',
    study_cafe: 'Study Cafe tách khu',
  };

  const OUTLET_CHIPS = {
    all_tables: 'Mọi bàn đều có',
    most_tables: 'Đa số bàn có ổ cắm',
    wall_only: 'Ổ cắm theo vách tường',
  };

  function formatSurveyBadge(space) {
    const [y, m] = String(space.surveyUpdatedAt || '2026-12').split('-');
    const dateLabel = m && y ? `${m}/${y}` : space.surveyUpdatedAt;
    const count = Array.isArray(space.branches) ? space.branches.length : 1;
    return count > 1
      ? `${count} cơ sở · ✓ Khảo sát ${dateLabel}`
      : `✓ Khảo sát ${dateLabel}`;
  }

  function readFilters() {
    const modelInput = filterForm ? filterForm.querySelector('input[name="model"]:checked') : null;
    const openInput = filterForm ? filterForm.querySelector('input[name="openType"]:checked') : null;
    return {
      query: searchInput ? searchInput.value : '',
      model: modelInput ? modelInput.value : 'all',
      openType: openInput ? openInput.value : 'all',
      hasGroupZone: Boolean(document.getElementById('f-group')?.checked),
      hasAllOutlets: Boolean(document.getElementById('f-outlets')?.checked),
      hasSpecialPerks: Boolean(document.getElementById('f-perks')?.checked),
      maxPrice50k: Boolean(document.getElementById('f-budget')?.checked),
      sort: sortSelect ? sortSelect.value : 'price_asc',
    };
  }

  function renderCard(space, savedSet) {
    const branches = Array.isArray(space.branches) && space.branches.length > 0 ? space.branches : [{}];
    const first = branches[0];
    const has24h = branches.some(b => b.openType === '24h');
    const hasLate = branches.some(b => b.openType === 'late_night' || b.openType === '24h');
    const hasGroup = branches.some(b => b.groupSupport);
    const hasAllOutlets = branches.some(b => b.outletsLevel === 'all_tables');
    const outletsLevel = hasAllOutlets ? 'all_tables' : (first.outletsLevel || 'most_tables');
    const perks = Array.isArray(space.specialPerks) ? space.specialPerks : [];
    const price = Number(space.minSessionPriceVnd) || 0;
    const budgetOk = price <= 50000;
    const isSaved = savedSet.has(space.id);
    const detailHref = `./detail.html?id=${encodeURIComponent(space.id)}`;

    const meta = branches.length > 1
      ? `${branches.length} cơ sở (${branches.map(b => b.district).join(' · ')}) · ${has24h ? 'Có cơ sở 24/7' : (first.openHours || '')}`
      : `${first.district || 'TP.HCM'} · ${first.nearCampus || ''} · ${first.openHours || ''}`.replace(/\s·\s·\s/g, ' · ');

    const priceHtml = price <= 0
      ? 'Miễn phí'
      : `${store.escapeHtml(store.formatVnd(price))} <span class="price-unit">/ buổi</span>`;

    const imgSrc = space.image || 'assets/img/study-hub.svg';

    return `
      <article
        class="space-card"
        data-model="${store.escapeHtml(space.spaceModel)}"
        data-open-late="${hasLate}"
        data-open-24h="${has24h}"
        data-group="${hasGroup}"
        data-outlets="${store.escapeHtml(outletsLevel)}"
        data-perks="${perks.length > 0}"
        data-budget="${budgetOk}"
      >
        <figure class="card-media">
          <img src="./${store.escapeHtml(imgSrc.replace(/^\.\//, ''))}" alt="${store.escapeHtml(space.name)}" loading="lazy">
          <figcaption class="sr-only">${store.escapeHtml(space.imageCaption || space.name)}</figcaption>
          <span class="badge-model">${store.escapeHtml(MODEL_BADGES[space.spaceModel] || space.spaceModel)}</span>
          <span class="badge-survey">${store.escapeHtml(formatSurveyBadge(space))}</span>
        </figure>
        <div class="card-body">
          <h2 class="card-title"><a href="${detailHref}">${store.escapeHtml(space.name)}</a></h2>
          <p class="card-meta">${store.escapeHtml(meta)}</p>
          <div class="chips-row">
            <span class="chip">${store.escapeHtml(OUTLET_CHIPS[outletsLevel] || 'Có ổ cắm')}</span>
            ${perks[0] ? `<span class="chip chip-perk">${store.escapeHtml(perks[0])}</span>` : ''}
            <span class="chip">${hasGroup ? 'Có khu học nhóm' : 'Chuyên tự học'}</span>
            ${has24h ? '<span class="chip">Mở 24/7</span>' : (hasLate ? '<span class="chip">Mở khuya</span>' : '')}
          </div>
          <div class="card-footer">
            <div class="price-tag">${priceHtml}</div>
            <div class="card-actions">
              <button
                class="btn btn-sm ${isSaved ? 'btn-saved' : 'btn-secondary'}"
                type="button"
                data-save-id="${store.escapeHtml(space.id)}"
                aria-pressed="${isSaved}"
              >${isSaved ? '★ Đã lưu' : '☆ Lưu'}</button>
              <a class="btn btn-sm btn-primary" href="${detailHref}">Chi tiết</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  function render() {
    const approved = store.getApproved();
    const savedSet = new Set(store.getSavedIds());
    const filtered = store.filterAndSortSpaces(approved, readFilters());

    grid.innerHTML = filtered.map(space => renderCard(space, savedSet)).join('');
    grid.hidden = filtered.length === 0;
    if (emptyState) emptyState.hidden = filtered.length > 0;

    if (countEl) {
      countEl.textContent = `Hiển thị ${filtered.length} / ${approved.length} địa điểm khảo sát`;
    }
    if (allModelPill) {
      allModelPill.textContent = `Tất cả (${approved.length})`;
    }
    store.syncNavBadge(document);
  }

  function resetAllFilters() {
    if (searchInput) searchInput.value = '';
    if (filterForm) filterForm.reset();
    if (sortSelect) sortSelect.value = 'price_asc';
    setTimeout(render, 0);
  }

  if (searchInput) {
    searchInput.addEventListener('input', render);
  }
  if (searchForm) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      render();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  if (filterForm) {
    filterForm.addEventListener('change', render);
    filterForm.addEventListener('reset', () => {
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'price_asc';
      setTimeout(render, 0);
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', render);
  }
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', resetAllFilters);
  }

  grid.addEventListener('click', e => {
    const btn = e.target.closest('button[data-save-id]');
    if (!btn) return;
    const id = btn.dataset.saveId;
    const { saved } = store.toggleSaved(id);
    btn.className = `btn btn-sm ${saved ? 'btn-saved' : 'btn-secondary'}`;
    btn.setAttribute('aria-pressed', String(saved));
    btn.textContent = saved ? '★ Đã lưu' : '☆ Lưu';
    store.syncNavBadge(document);
  });

  render();
}());
