(function () {
  const store = window.StudySpotStore;
  const form = document.getElementById('contribute-form');
  if (!store || !form) return;

  const open24hCheckbox = document.getElementById('contrib-24h');
  const openTimeInput = document.getElementById('contrib-open');
  const closeTimeInput = document.getElementById('contrib-close');
  const pricingSelect = document.getElementById('contrib-pricing-model');
  const priceInput = document.getElementById('contrib-price');
  const banner = document.getElementById('pending-confirm');
  const session = store.requireAuth();
  if (!session) return;
  store.syncNavAuth(document);

  const emailField = document.getElementById('contrib-email');
  if (emailField && !emailField.value && session.email) {
    emailField.value = session.email;
  }

  function sync24hState() {
    const is24h = Boolean(open24hCheckbox && open24hCheckbox.checked);
    if (openTimeInput) openTimeInput.disabled = is24h;
    if (closeTimeInput) closeTimeInput.disabled = is24h;
  }

  function syncPricingState() {
    if (!pricingSelect || !priceInput) return;
    if (pricingSelect.value === 'free_library') {
      priceInput.value = '0';
    }
  }

  if (open24hCheckbox) {
    open24hCheckbox.addEventListener('change', sync24hState);
    sync24hState();
  }

  if (pricingSelect) {
    pricingSelect.addEventListener('change', syncPricingState);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const saved = store.addPending({
      name: fd.get('name'),
      spaceModel: fd.get('spaceModel'),
      address: fd.get('address'),
      googleMapsUrl: fd.get('googleMapsUrl'),
      websiteUrl: fd.get('websiteUrl'),
      openTime: fd.get('openTime'),
      closeTime: fd.get('closeTime'),
      isOpen24h: Boolean(open24hCheckbox && open24hCheckbox.checked),
      confirmQuietPolicy: Boolean(fd.get('confirmQuietPolicy')),
      pricingModel: fd.get('pricingModel'),
      pricePerSession: fd.get('pricePerSession'),
      outletsLevel: fd.get('outletsLevel'),
      specialPerks: fd.get('specialPerks'),
      groupSupport: fd.get('groupSupport'),
      contributorEmail: fd.get('contributorEmail'),
      peakNotes: fd.get('peakNotes'),
    });

    if (banner) {
      banner.style.display = 'block';
      const canReview = store.can(session.role, 'view_dashboard');
      banner.innerHTML = `
        <h2>Đã ghi nhận đề xuất "${store.escapeHtml(saved.name)}" ở trạng thái Pending</h2>
        <p>Đề xuất đã được lưu vào hàng đợi kiểm duyệt trên trình duyệt (<code>localStorage</code>). Admin hoặc Mod sẽ kiểm duyệt trước khi hiển thị công khai trên Trang chủ.</p>
        <div class="card-actions">
          ${canReview ? '<a class="btn btn-sm btn-primary" href="./admin.html">Mở trang Quản trị để duyệt &rarr;</a>' : ''}
          <a class="btn btn-sm ${canReview ? 'btn-secondary' : 'btn-primary'}" href="./index.html">Quay về trang chủ</a>
        </div>`;
      banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    form.reset();
    sync24hState();
  });

  form.addEventListener('reset', () => {
    setTimeout(sync24hState, 0);
  });
}());
