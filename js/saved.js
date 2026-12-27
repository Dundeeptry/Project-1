(function () {
  const store = window.StudySpotStore;
  const tableSection = document.getElementById('saved-table-section');
  const tbody = tableSection ? tableSection.querySelector('tbody') : null;
  const emptyState = document.getElementById('saved-empty-state');
  const heading = document.querySelector('.saved-title-group h1');
  if (!store || !tableSection || !tbody || !emptyState) return;

  const session = store.requireAuth();
  if (!session) return;
  store.syncNavAuth(document);

  const MODEL_LABELS = {
    study_hub: 'Study Hub · Mua thời gian',
    library: 'Thư viện công lập',
    study_cafe: 'Study Cafe tách khu',
  };

  const OUTLET_LABELS = {
    all_tables: 'Mọi bàn đều có',
    most_tables: 'Đa số bàn có ổ',
    wall_only: 'Vách tường (70%)',
  };

  function render() {
    const savedIds = store.getSavedIds();
    const approvedMap = new Map(store.getApproved().map(s => [s.id, s]));
    const savedSpaces = savedIds.map(id => approvedMap.get(id)).filter(Boolean);

    if (heading) {
      heading.textContent = `Địa điểm đã lưu & So sánh nhanh (${savedSpaces.length})`;
    }
    store.syncNavBadge(document);

    if (savedSpaces.length === 0) {
      tableSection.hidden = true;
      emptyState.hidden = false;
      const tag = emptyState.querySelector('.empty-state-tag');
      if (tag) tag.textContent = 'Danh sách lưu đang trống (0 địa điểm)';
      return;
    }

    tableSection.hidden = false;
    emptyState.hidden = true;

    tbody.innerHTML = savedSpaces.map(space => {
      const branches = Array.isArray(space.branches) && space.branches.length > 0 ? space.branches : [{}];
      const first = branches[0];
      const detailHref = `./detail.html?id=${encodeURIComponent(space.id)}`;
      const subText = branches.length > 1
        ? `${branches.length} cơ sở (${branches.map(b => b.district).join(' · ')})`
        : `${first.district || 'TP.HCM'}${first.nearCampus ? ` · ${first.nearCampus}` : ''}`;
      const priceText = (Number(space.minSessionPriceVnd) || 0) <= 0
        ? 'Miễn phí'
        : `${store.formatVnd(space.minSessionPriceVnd)} / buổi`;
      const perksText = (space.specialPerks || []).slice(0, 2).join(', ') || '—';
      const groupText = branches.some(b => b.groupSupport)
        ? (first.groupCapacity || 'Có khu học nhóm')
        : 'Chỉ tự học im lặng';

      return `
        <tr>
          <td>
            <strong><a href="${detailHref}">${store.escapeHtml(space.name)}</a></strong><br>
            <span class="price-unit">${store.escapeHtml(subText)}</span>
          </td>
          <td>${store.escapeHtml(MODEL_LABELS[space.spaceModel] || space.spaceModel)}</td>
          <td class="price-cell">${store.escapeHtml(priceText)}</td>
          <td>${store.escapeHtml(OUTLET_LABELS[first.outletsLevel] || 'Có ổ cắm')}</td>
          <td>${store.escapeHtml(perksText)}</td>
          <td>${store.escapeHtml(groupText)}</td>
          <td>${store.escapeHtml(first.openHours || '—')}</td>
          <td class="table-actions">
            <a class="btn btn-sm btn-primary" href="${detailHref}">Xem chi tiết</a>
            <button class="btn btn-sm btn-danger" type="button" data-remove-id="${store.escapeHtml(space.id)}">Bỏ lưu</button>
          </td>
        </tr>`;
    }).join('');
  }

  tbody.addEventListener('click', e => {
    const btn = e.target.closest('button[data-remove-id]');
    if (!btn) return;
    store.removeSaved(btn.dataset.removeId);
    render();
  });

  render();
}());
