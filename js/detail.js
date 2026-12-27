(function () {
  const store = window.StudySpotStore;
  const root = document.getElementById('detail-root');
  if (!store || !root) return;

  const session = store.requireAuth();
  if (!session) return;
  store.syncNavAuth(document);

  const MODEL_LABELS = {
    study_hub: 'Study Hub · Mua thời gian',
    library: 'Thư viện / Khu tự học',
    study_cafe: 'Study Cafe tách khu',
  };

  const OUTLET_TITLES = {
    all_tables: 'Mọi bàn đều có',
    most_tables: 'Đa số bàn có ổ cắm',
    wall_only: 'Ổ cắm theo vách tường',
  };

  const OUTLET_NOTES = {
    all_tables: 'Đầy đủ ổ cắm thuận tiện cho laptop tại mọi vị trí ngồi',
    most_tables: 'Ưu tiên bàn khu vực chính và sát cột điện',
    wall_only: 'Nên chọn chỗ ngồi dọc vách tường nếu cần sạc lâu',
  };

  function formatSurveyMonth(raw) {
    const [y, m] = String(raw || '2026-12').split('-');
    return m && y ? `${m}/${y}` : String(raw || '12/2026');
  }

  const params = new URLSearchParams(window.location.search);
  const approved = store.getApproved();
  if (approved.length === 0) return;

  const requestedId = params.get('id');
  const space = approved.find(s => s.id === requestedId)
    || approved.find(s => s.id === 'ways-station-hub')
    || approved[0];

  const branches = Array.isArray(space.branches) && space.branches.length > 0
    ? space.branches
    : [{ branchId: 'main', branchName: space.name, district: 'TP.HCM', address: '', openHours: 'Chưa rõ', openType: 'regular', outletsLevel: 'most_tables', groupSupport: false }];

  let activeBranchId = params.get('branch');
  if (!branches.some(b => b.branchId === activeBranchId)) {
    activeBranchId = branches[0].branchId;
  }

  function render() {
    const branch = branches.find(b => b.branchId === activeBranchId) || branches[0];
    const modelLabel = MODEL_LABELS[space.spaceModel] || space.spaceModel;
    const isSaved = store.isSaved(space.id);
    const surveyDate = formatSurveyMonth(space.surveyUpdatedAt);
    const imgSrc = `./${String(space.image || 'assets/img/study-hub.svg').replace(/^\.\//, '')}`;
    const perks = Array.isArray(space.specialPerks) ? space.specialPerks : [];
    const primaryPerk = perks[0] || 'Không gian chuyên học';
    const extraPerks = perks.slice(1).join(' · ') || 'Áp dụng quy chuẩn yên tĩnh bền vững';
    const safeWeb = store.sanitizeHttpUrl(space.websiteUrl);
    const safeMaps = store.sanitizeHttpUrl(branch.googleMapsUrl);
    const headingTitle = branches.length > 1 ? `${space.name} — ${branch.branchName}` : space.name;

    document.title = `${headingTitle} — StudySpot`;

    const branchSelectorHtml = branches.length > 1 ? `
      <nav id="branch-selector" class="branch-selector" aria-label="Chọn cơ sở">
        <div class="branch-header">
          <div class="branch-title-wrap">
            <h2>Chọn cơ sở của ${store.escapeHtml(space.name)}</h2>
            <span class="branch-count-pill">${branches.length} chi nhánh</span>
          </div>
          <p class="branch-note">Bảng giá &amp; nội quy áp dụng chung · Địa chỉ, giờ mở cửa hiển thị theo cơ sở đang chọn</p>
        </div>
        <div class="branch-grid">
          ${branches.map(b => {
            const active = b.branchId === branch.branchId;
            const statusText = active ? 'Đang xem' : (b.openType === '24h' ? 'Mở 24/7' : (b.openType === 'late_night' ? 'Mở khuya' : 'Tiêu chuẩn'));
            return `
              <button
                class="branch-card ${active ? 'is-active' : ''}"
                type="button"
                data-branch-id="${store.escapeHtml(b.branchId)}"
                aria-pressed="${active}"
              >
                <span class="branch-card-top">
                  <strong>${store.escapeHtml(b.branchName)}</strong>
                  <span class="branch-status">${store.escapeHtml(statusText)}</span>
                </span>
                <p>${store.escapeHtml(b.address)}${b.nearCampus ? ` · ${store.escapeHtml(b.nearCampus)}` : ''}</p>
                <p>${store.escapeHtml(b.openHours || 'Chưa rõ')}${b.groupCapacity ? ` · ${store.escapeHtml(b.groupCapacity)}` : ''}</p>
              </button>`;
          }).join('')}
        </div>
      </nav>` : '';

    const pricingRows = (space.pricingPackages || []).map(row => `
      <tr>
        <td><strong>${store.escapeHtml(row.package)}</strong></td>
        <td class="price-cell">${store.escapeHtml(row.priceLabel || store.formatVnd(row.priceVnd))}</td>
        <td>${store.escapeHtml(row.packageNote || '—')}</td>
      </tr>`).join('');

    const websiteHtml = safeWeb ? `
      <section class="website-card" aria-label="Website chính thức của quán">
        <div class="website-card-info">
          <span class="branch-count-pill">Kênh thông tin chính thức</span>
          <h2>Website chính thức của ${store.escapeHtml(space.name)}</h2>
          <p class="section-sub">Xem bảng giá cập nhật mới nhất, chương trình ưu đãi sinh viên, lịch mở cửa và thông tin đặt phòng nhóm trực tiếp trên website của quán (mở trong tab mới).</p>
          <p class="website-url">${store.escapeHtml(safeWeb)}</p>
        </div>
        <a class="btn btn-primary btn-lg" href="${store.escapeHtml(safeWeb)}" target="_blank" rel="noopener noreferrer">Truy cập website quán &nearr;</a>
      </section>` : `
      <section class="website-card" aria-label="Thông tin liên hệ ngoài">
        <div class="website-card-info">
          <span class="empty-state-tag">Chưa có website riêng</span>
          <h2>Đối chiếu thông tin trực tiếp của ${store.escapeHtml(space.name)}</h2>
          <p class="detail-fallback-note">Địa điểm này hiện chưa cung cấp website chính thức. Bạn có thể kiểm tra giờ mở cửa, ảnh thực tế và nhận xét mới nhất trên Google Maps hoặc liên hệ trực tiếp cơ sở.</p>
        </div>
        ${safeMaps ? `<a class="btn btn-secondary btn-lg" href="${store.escapeHtml(safeMaps)}" target="_blank" rel="noopener noreferrer">Mở trên Google Maps &nearr;</a>` : ''}
      </section>`;

    root.innerHTML = `
      <nav id="breadcrumb" class="breadcrumb" aria-label="Đường dẫn">
        <a href="./index.html">Trang chủ</a>
        <span aria-hidden="true">/</span>
        <span>${store.escapeHtml(modelLabel)}</span>
        <span aria-hidden="true">/</span>
        <strong>${store.escapeHtml(space.name)}</strong>
        ${branches.length > 1 ? `<span aria-hidden="true">/</span><span>${store.escapeHtml(branch.branchName)}</span>` : ''}
      </nav>

      ${branchSelectorHtml}

      <article class="branch-panel is-active" data-branch="${store.escapeHtml(branch.branchId)}" aria-label="Chi tiết ${store.escapeHtml(headingTitle)}">
        <section class="overview-card">
          <figure class="detail-figure">
            <img src="${store.escapeHtml(imgSrc)}" alt="${store.escapeHtml(headingTitle)}">
            <figcaption>${store.escapeHtml(space.imageCaption || headingTitle)}</figcaption>
          </figure>
          <div class="overview-info">
            <span class="survey-pill">✓ Thông số khảo sát thực tế bởi StudySpot (Cập nhật ${store.escapeHtml(surveyDate)})</span>
            <h1>${store.escapeHtml(headingTitle)}</h1>
            <ul class="info-list">
              <li><strong>Mô hình:</strong> ${store.escapeHtml(modelLabel)}</li>
              <li><strong>Địa chỉ:</strong> ${store.escapeHtml(branch.address || 'Chưa cập nhật')}${branch.nearCampus ? ` (${store.escapeHtml(branch.nearCampus)})` : ''}</li>
              <li><strong>Giờ mở cửa:</strong> ${store.escapeHtml(branch.openHours || 'Chưa cập nhật')}</li>
              ${branch.contact ? `<li><strong>Liên hệ cơ sở:</strong> ${store.escapeHtml(branch.contact)}</li>` : ''}
            </ul>
            <div class="overview-actions">
              <button
                id="detail-save-btn"
                class="btn ${isSaved ? 'btn-saved' : 'btn-primary'}"
                type="button"
                aria-pressed="${isSaved}"
              >${isSaved ? '★ Đã lưu vào danh sách' : '☆ Lưu vào danh sách so sánh'}</button>
              ${safeMaps ? `<a class="btn btn-secondary" href="${store.escapeHtml(safeMaps)}" target="_blank" rel="noopener noreferrer">Xem vị trí &amp; nhận xét trên Google Maps &nearr;</a>` : ''}
            </div>
          </div>
        </section>

        <section class="specs-grid" aria-label="Thông số nhanh">
          <div class="spec-tile">
            <span class="spec-kicker">Ổ cắm điện</span>
            <p class="spec-value">${store.escapeHtml(OUTLET_TITLES[branch.outletsLevel] || 'Có ổ cắm')}</p>
            <p class="spec-note">${store.escapeHtml(OUTLET_NOTES[branch.outletsLevel] || 'Phù hợp học tập với laptop')}</p>
          </div>
          <div class="spec-tile">
            <span class="spec-kicker">Dịch vụ đặc biệt</span>
            <p class="spec-value">${store.escapeHtml(primaryPerk)}</p>
            <p class="spec-note">${store.escapeHtml(extraPerks)}</p>
          </div>
          <div class="spec-tile">
            <span class="spec-kicker">Hỗ trợ học nhóm</span>
            <p class="spec-value">${branch.groupSupport ? 'Có phòng / khu tách biệt' : 'Chỉ tự học im lặng'}</p>
            <p class="spec-note">${store.escapeHtml(branch.groupSupport ? (branch.groupCapacity || 'Hỗ trợ thảo luận tách biệt') : 'Ưu tiên sự yên tĩnh tuyệt đối')}</p>
          </div>
        </section>
      </article>

      <section class="policy-box" aria-label="Nội quy giữ yên tĩnh">
        <h2>Nội quy giữ yên tĩnh &amp; Phân khu (${store.escapeHtml(modelLabel)})</h2>
        <p>${store.escapeHtml(space.quietPolicy || 'Địa điểm có nội quy giữ yên tĩnh rõ ràng.')}</p>
      </section>

      <section class="section-card" aria-label="Bảng gói thời gian và loại chỗ ngồi">
        <h2>Bảng gói thời gian &amp; Loại chỗ ngồi</h2>
        <p class="section-sub">
          ${perks.length ? `Dịch vụ chung (${store.escapeHtml(perks.join(', '))}) áp dụng cho mọi gói · ` : ''}Khung giờ thường đông tham khảo: <strong>${store.escapeHtml(space.peakHoursNote || 'Chưa ghi nhận')}</strong>.
        </p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Gói / Loại chỗ ngồi</th>
                <th scope="col">Mức giá tham khảo</th>
                <th scope="col">Đặc điểm &amp; Lưu ý của gói</th>
              </tr>
            </thead>
            <tbody>${pricingRows}</tbody>
          </table>
        </div>
        <div class="price-report-row">
          <span>Giá tham khảo khảo sát tháng ${store.escapeHtml(surveyDate)} — có thể thay đổi theo chính sách quán.</span>
          <a href="./contribute.html">Giá tại quán đã thay đổi? Báo cập nhật &rarr;</a>
        </div>
      </section>

      ${websiteHtml}
    `;

    store.syncNavBadge(document);
  }

  root.addEventListener('click', e => {
    const branchBtn = e.target.closest('button[data-branch-id]');
    if (branchBtn) {
      activeBranchId = branchBtn.dataset.branchId;
      const nextUrl = `./detail.html?id=${encodeURIComponent(space.id)}&branch=${encodeURIComponent(activeBranchId)}`;
      try {
        window.history.replaceState(null, '', nextUrl);
      } catch {
        // ignore history error on restricted file:// origins
      }
      render();
      return;
    }

    if (e.target.closest('#detail-save-btn')) {
      store.toggleSaved(space.id);
      render();
    }
  });

  render();
}());
