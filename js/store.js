(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(root);
  } else {
    root.StudySpotStore = factory(root);
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  const KEYS = {
    approved: 'studyspot_spaces_v2',
    pending: 'studyspot_pending_v1',
    rejected: 'studyspot_rejected_v1',
    mods: 'studyspot_mods_v1',
    users: 'studyspot_users_v1',
    saved: 'studyspot_saved_v2',
    session: 'studyspot_session_v1',
  };

  const DEFAULT_USERS = [
    {
      id: 'user-sv-demo',
      name: 'Nguyễn Minh Anh',
      email: 'sinhvien@student.edu.vn',
      password: 'sv1234',
      role: 'user',
      createdAt: '2026-12-20',
    },
  ];

  const DEFAULT_SAVED_IDS = [
    'ways-station-hub',
    'thu-vien-khth-tphcm',
    'three-oclock-24h',
  ];

  const PERMISSIONS = {
    mod: new Set([
      'view_dashboard',
      'approve_pending',
      'reject_pending',
      'edit_space',
      'delete_space',
    ]),
    admin: new Set([
      'view_dashboard',
      'approve_pending',
      'reject_pending',
      'edit_space',
      'create_space',
      'delete_space',
      'restore_rejected',
      'delete_rejected',
      'manage_mods',
      'reset_demo',
    ]),
  };

  const MODEL_IMAGES = {
    study_hub: 'assets/img/study-hub.svg',
    library: 'assets/img/library.svg',
    study_cafe: 'assets/img/study-cafe.svg',
  };

  const GENERIC_SVG_IMAGES = new Set(Object.values(MODEL_IMAGES));

  const DEFAULT_PENDING = [
    {
      id: 'pend-goc-hoc-tap-24h',
      name: 'Góc Học Tập 24h — Sư Vạn Hạnh',
      spaceModel: 'study_hub',
      address: '412 Sư Vạn Hạnh, P.9, Quận 10, TP.HCM (Gần ĐH Huflit / Bách Khoa)',
      district: 'Quận 10',
      googleMapsUrl: 'https://maps.google.com/?q=412+Su+Van+Hanh+Quan+10+TPHCM',
      websiteUrl: 'https://gochoctap24h.vn',
      openHours: 'Mở cửa 24/7',
      openType: '24h',
      pricingModel: 'session_pack',
      minSessionPriceVnd: 45000,
      outletsLevel: 'all_tables',
      specialPerks: ['Nước lọc miễn phí', 'In ấn giá SV'],
      groupSupport: true,
      confirmQuietPolicy: true,
      contributorEmail: 'minh.anh@student.edu.vn',
      peakNotes: 'Tầng 2 hoàn toàn yên tĩnh; thường đông khung 19:00 – 23:00 mùa thi.',
      submittedAt: '2026-12-26',
      status: 'pending',
    },
    {
      id: 'pend-cafe-nhac-song',
      name: 'Cà phê Nhạc Sống Chill',
      spaceModel: 'study_cafe',
      address: '15 Nguyễn Huệ, P. Bến Nghé, Quận 1, TP.HCM',
      district: 'Quận 1',
      googleMapsUrl: 'https://maps.google.com/?q=15+Nguyen+Hue+Quan+1+TPHCM',
      websiteUrl: '',
      openHours: '08:00 – 23:00',
      openType: 'late_night',
      pricingModel: 'drink_entry',
      minSessionPriceVnd: 65000,
      outletsLevel: 'wall_only',
      specialPerks: [],
      groupSupport: false,
      confirmQuietPolicy: false,
      contributorEmail: 'khach.vang.lai@gmail.com',
      peakNotes: 'Có nhạc acoustic buổi tối nên khá ồn, bàn thấp khó ngồi laptop lâu.',
      submittedAt: '2026-12-25',
      status: 'pending',
    },
  ];

  const DEFAULT_REJECTED = [
    {
      id: 'rej-cafe-song-ao',
      name: 'Cafe Sống Ảo Phố Đi Bộ',
      spaceModel: 'study_cafe',
      address: '88 Đồng Khởi, P. Bến Nghé, Quận 1, TP.HCM',
      district: 'Quận 1',
      googleMapsUrl: '',
      websiteUrl: '',
      openHours: '07:00 – 22:00',
      openType: 'regular',
      minSessionPriceVnd: 70000,
      outletsLevel: 'wall_only',
      specialPerks: [],
      groupSupport: false,
      contributorEmail: 'an.nguyen@gmail.com',
      peakNotes: 'Quán đông khách chụp ảnh cuối tuần.',
      submittedAt: '2026-12-20',
      rejectedAt: '2026-12-21',
      rejectedBy: 'mod',
      rejectReason: 'Quán cà phê bán nước thông thường, không có nội quy giữ yên tĩnh.',
      status: 'rejected',
    },
  ];

  const DEFAULT_ADMIN_ACCOUNT = {
    name: 'Hồ Đặng Đăng Dương (Admin)',
    email: 'admin@studyspot.edu.vn',
    password: 'admin123',
    role: 'admin',
  };

  const DEFAULT_MODS = [
    {
      id: 'mod-minh-anh',
      name: 'Nguyễn Minh Anh',
      email: 'minhanh.mod@studyspot.edu.vn',
      password: 'mod123',
      area: 'Quận 10 · Quận 3 · Quận 1',
      active: true,
      reviewedCount: 5,
    },
    {
      id: 'mod-quoc-bao',
      name: 'Trần Quốc Bảo',
      email: 'quocbao.mod@studyspot.edu.vn',
      password: 'mod123',
      area: 'Thủ Đức · Bình Thạnh',
      active: true,
      reviewedCount: 3,
    },
  ];

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeHttpUrl(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href.replace(/\/$/, trimmed.endsWith('/') ? '/' : '');
      }
      return '';
    } catch {
      return '';
    }
  }

  function sanitizeNextPath(raw, role) {
    const fallback = role === 'admin' || role === 'mod' ? './admin.html' : './index.html';
    const cleaned = String(raw || '').trim().replace(/^\.\//, '');
    if (!/^(index|detail|saved|contribute|admin)\.html(\?[a-zA-Z0-9_=&%-]*)?$/.test(cleaned)) {
      return fallback;
    }
    if (role === 'user' && cleaned.startsWith('admin.html')) {
      return './index.html';
    }
    return './' + cleaned;
  }

  function formatVnd(amount) {
    const num = Number(amount) || 0;
    if (num <= 0) return 'Miễn phí';
    return num.toLocaleString('vi-VN') + 'đ';
  }

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function slugify(text) {
    return normalizeText(text)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'space';
  }

  function getOpenRank(space) {
    const branches = Array.isArray(space.branches) ? space.branches : [];
    if (branches.some(b => b.openType === '24h')) return 2;
    if (branches.some(b => b.openType === 'late_night')) return 1;
    return 0;
  }

  function filterAndSortSpaces(spaces, opts) {
    const options = opts || {};
    const q = normalizeText(options.query);
    const model = options.model || 'all';
    const openType = options.openType || 'all';
    const sort = options.sort || 'price_asc';

    const filtered = (Array.isArray(spaces) ? spaces : []).filter(space => {
      if (model !== 'all' && space.spaceModel !== model) return false;
      const branches = Array.isArray(space.branches) ? space.branches : [];
      const has24h = branches.some(b => b.openType === '24h');
      const hasLate = branches.some(b => b.openType === 'late_night' || b.openType === '24h');
      if (openType === '24h' && !has24h) return false;
      if (openType === 'late_night' && !hasLate) return false;
      if (options.hasGroupZone && !branches.some(b => b.groupSupport)) return false;
      if (options.hasAllOutlets && !branches.some(b => b.outletsLevel === 'all_tables')) return false;
      if (options.hasSpecialPerks && (!Array.isArray(space.specialPerks) || space.specialPerks.length === 0)) return false;
      if (options.maxPrice50k && (Number(space.minSessionPriceVnd) || 0) > 50000) return false;

      if (q) {
        const haystack = normalizeText([
          space.name,
          space.quietPolicy,
          ...(space.specialPerks || []),
          ...branches.flatMap(b => [b.branchName, b.district, b.nearCampus, b.address]),
        ].join(' '));
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = filtered.slice();
    sorted.sort((a, b) => {
      if (sort === 'survey_newest') {
        const cmp = String(b.surveyUpdatedAt || '').localeCompare(String(a.surveyUpdatedAt || ''));
        if (cmp !== 0) return cmp;
      } else if (sort === 'open_late') {
        const rankDiff = getOpenRank(b) - getOpenRank(a);
        if (rankDiff !== 0) return rankDiff;
      }
      return (Number(a.minSessionPriceVnd) || 0) - (Number(b.minSessionPriceVnd) || 0);
    });
    return sorted;
  }

  function currentMonth() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }

  function todayIso() {
    const d = new Date();
    return currentMonth() + '-' + String(d.getDate()).padStart(2, '0');
  }

  function can(role, action) {
    const perms = PERMISSIONS[role];
    return Boolean(perms && perms.has(action));
  }

  function assertPermission(role, action) {
    if (!can(role, action)) {
      throw new Error(`Không có quyền thực hiện thao tác "${action}" với vai trò "${role || 'guest'}".`);
    }
  }

  function inferDistrict(address) {
    const match = String(address || '').match(/(Quận\s*\d+|Q\.?\s*\d+|Bình Thạnh|Thủ Đức|Tân Bình|Phú Nhuận|Gò Vấp|Tân Phú|Bình Tân)/i);
    if (!match) return 'TP.HCM';
    const raw = match[1].replace(/^Q\.?\s*/i, 'Quận ');
    return raw.trim();
  }

  function inferOpenType(isOpen24h, openTime, closeTime) {
    if (isOpen24h) return '24h';
    if (!closeTime) return 'regular';
    const [h, m] = String(closeTime).split(':').map(Number);
    if (h > 22 || (h === 22 && m > 0) || h < 5) return 'late_night';
    return 'regular';
  }

  function normalizePerks(perks) {
    if (Array.isArray(perks)) {
      return perks.map(p => String(p).trim()).filter(Boolean);
    }
    return String(perks || '')
      .split(',')
      .map(p => p.trim())
      .filter(Boolean);
  }

  function pendingToApproved(item) {
    const district = item.district || inferDistrict(item.address);
    const model = MODEL_IMAGES[item.spaceModel] ? item.spaceModel : 'study_hub';
    const price = Math.max(0, Number(item.minSessionPriceVnd) || 0);
    const priceLabel = price <= 0 ? 'Miễn phí' : formatVnd(price) + ' / buổi';
    const openType = item.openType || 'regular';
    const idBase = slugify(item.name);

    return {
      id: idBase + '-' + Date.now().toString(36).slice(-4),
      name: String(item.name || '').trim(),
      spaceModel: model,
      websiteUrl: sanitizeHttpUrl(item.websiteUrl),
      image: MODEL_IMAGES[model],
      imageCaption: `Không gian học tập tại ${item.name}`,
      specialPerks: normalizePerks(item.specialPerks),
      quietPolicy: String(item.peakNotes || 'Không gian đã được kiểm duyệt có nội quy giữ yên tĩnh / tách khu học riêng.').trim(),
      pricingPackages: [
        {
          package: price <= 0 ? 'Vé vào cửa / Thẻ bạn đọc' : 'Gói buổi tự học (tham khảo)',
          priceVnd: price,
          priceLabel,
          packageNote: 'Dữ liệu từ đề xuất cộng đồng đã được kiểm duyệt.',
        },
      ],
      peakHoursNote: String(item.peakNotes || 'Chưa ghi nhận khung giờ đông đặc biệt.').trim(),
      minSessionPriceVnd: price,
      branches: [
        {
          branchId: slugify(district),
          branchName: `Cơ sở ${district}`,
          district,
          nearCampus: item.nearCampus || district,
          address: String(item.address || '').trim(),
          googleMapsUrl: sanitizeHttpUrl(item.googleMapsUrl),
          openHours: item.openHours || '07:30 – 22:00',
          openType,
          contact: item.contact || item.contributorEmail || '',
          outletsLevel: item.outletsLevel || 'most_tables',
          groupSupport: Boolean(item.groupSupport),
          groupCapacity: item.groupSupport ? 'Có khu học nhóm' : undefined,
        },
      ],
      surveyUpdatedAt: currentMonth(),
      status: 'approved',
    };
  }

  function createStore(storageBackend, defaultSpaces) {
    const storage = storageBackend;
    const baseSpaces = Array.isArray(defaultSpaces) ? defaultSpaces : [];

    function readJson(key, fallback) {
      if (!storage) return clone(fallback);
      try {
        const raw = storage.getItem(key);
        if (raw === null) return clone(fallback);
        return JSON.parse(raw);
      } catch {
        return clone(fallback);
      }
    }

    function writeJson(key, value) {
      if (!storage) return;
      storage.setItem(key, JSON.stringify(value));
    }

    function ensureSeeded() {
      if (!storage) return;
      if (storage.getItem(KEYS.approved) === null) writeJson(KEYS.approved, baseSpaces);
      if (storage.getItem(KEYS.pending) === null) writeJson(KEYS.pending, DEFAULT_PENDING);
      if (storage.getItem(KEYS.rejected) === null) writeJson(KEYS.rejected, DEFAULT_REJECTED);
      if (storage.getItem(KEYS.mods) === null) writeJson(KEYS.mods, DEFAULT_MODS);
      if (storage.getItem(KEYS.users) === null) writeJson(KEYS.users, DEFAULT_USERS);
      if (storage.getItem(KEYS.saved) === null) writeJson(KEYS.saved, DEFAULT_SAVED_IDS);
    }

    function getUsers() {
      ensureSeeded();
      return readJson(KEYS.users, DEFAULT_USERS);
    }

    function getSavedIds() {
      ensureSeeded();
      const approvedIds = new Set(getApproved().map(s => s.id));
      const rawIds = readJson(KEYS.saved, DEFAULT_SAVED_IDS);
      return Array.isArray(rawIds) ? rawIds.filter(id => approvedIds.has(id)) : [];
    }

    function isSaved(spaceId) {
      return getSavedIds().includes(spaceId);
    }

    function toggleSaved(spaceId) {
      const current = getSavedIds();
      const idx = current.indexOf(spaceId);
      let saved;
      if (idx >= 0) {
        current.splice(idx, 1);
        saved = false;
      } else {
        current.push(spaceId);
        saved = true;
      }
      writeJson(KEYS.saved, current);
      return { saved, ids: current };
    }

    function removeSaved(spaceId) {
      const next = getSavedIds().filter(id => id !== spaceId);
      writeJson(KEYS.saved, next);
      return next;
    }

    function syncNavBadge(doc) {
      const targetDoc = doc || (typeof document !== 'undefined' ? document : null);
      if (!targetDoc) return;
      const count = String(getSavedIds().length);
      targetDoc.querySelectorAll('.nav-badge').forEach(el => {
        el.textContent = count;
      });
    }

    function getApproved() {
      ensureSeeded();
      const spaces = readJson(KEYS.approved, baseSpaces);
      const baseImgById = new Map(baseSpaces.map(s => [s.id, s.image]));
      let upgraded = false;
      for (const space of spaces) {
        const nextImg = baseImgById.get(space.id);
        if (nextImg && GENERIC_SVG_IMAGES.has(space.image) && nextImg !== space.image) {
          space.image = nextImg;
          upgraded = true;
        }
      }
      if (upgraded) writeJson(KEYS.approved, spaces);
      return spaces;
    }

    function getPending() {
      ensureSeeded();
      return readJson(KEYS.pending, DEFAULT_PENDING);
    }

    function getRejected() {
      ensureSeeded();
      return readJson(KEYS.rejected, DEFAULT_REJECTED);
    }

    function getMods() {
      ensureSeeded();
      return readJson(KEYS.mods, DEFAULT_MODS);
    }

    function getSession() {
      return readJson(KEYS.session, null);
    }

    function setSession(role, email, name) {
      if (role !== 'admin' && role !== 'mod' && role !== 'user') {
        throw new Error('Vai trò đăng nhập không hợp lệ.');
      }
      const cleanEmail = String(email || '').trim() || (role === 'admin' ? DEFAULT_ADMIN_ACCOUNT.email : 'sinhvien@student.edu.vn');
      const cleanName = String(name || '').trim() || (role === 'admin' ? DEFAULT_ADMIN_ACCOUNT.name : cleanEmail);
      const session = { role, email: cleanEmail, name: cleanName, signedInAt: new Date().toISOString() };
      writeJson(KEYS.session, session);
      return session;
    }

    function clearSession() {
      if (storage) storage.removeItem(KEYS.session);
    }

    function registerUser(input) {
      const name = String(input?.name || '').trim();
      const email = String(input?.email || '').trim().toLowerCase();
      const password = String(input?.password || '');
      const confirmPassword = input?.confirmPassword;

      if (name.length < 2) {
        throw new Error('Họ và tên phải có ít nhất 2 ký tự.');
      }
      if (!email || !email.includes('@') || !email.includes('.')) {
        throw new Error('Vui lòng nhập địa chỉ email hợp lệ.');
      }
      if (password.length < 6) {
        throw new Error('Mật khẩu phải có ít nhất 6 ký tự.');
      }
      if (confirmPassword !== undefined && password !== String(confirmPassword)) {
        throw new Error('Mật khẩu xác nhận không khớp.');
      }

      const existsAdmin = email === DEFAULT_ADMIN_ACCOUNT.email.toLowerCase();
      const existsMod = getMods().some(m => m.email.toLowerCase() === email);
      const users = getUsers();
      const existsUser = users.some(u => u.email.toLowerCase() === email);
      if (existsAdmin || existsMod || existsUser) {
        throw new Error('Email này đã được đăng ký.');
      }

      const newUser = {
        id: 'user-' + slugify(name) + '-' + Date.now().toString(36).slice(-4),
        name,
        email,
        password,
        role: 'user',
        createdAt: todayIso(),
      };
      users.push(newUser);
      writeJson(KEYS.users, users);
      return setSession('user', newUser.email, newUser.name);
    }

    function authenticate(email, password) {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const rawPassword = String(password || '');
      if (!normalizedEmail || !rawPassword) {
        throw new Error('Vui lòng nhập đầy đủ email và mật khẩu.');
      }

      if (normalizedEmail === DEFAULT_ADMIN_ACCOUNT.email.toLowerCase()) {
        if (rawPassword !== DEFAULT_ADMIN_ACCOUNT.password) {
          throw new Error('Email hoặc mật khẩu không đúng.');
        }
        return setSession('admin', DEFAULT_ADMIN_ACCOUNT.email, DEFAULT_ADMIN_ACCOUNT.name);
      }

      const mod = getMods().find(m => m.email.toLowerCase() === normalizedEmail);
      if (mod) {
        if (rawPassword !== (mod.password || 'mod123')) {
          throw new Error('Email hoặc mật khẩu không đúng.');
        }
        if (!mod.active) {
          throw new Error('Tài khoản kiểm duyệt viên này đang bị tạm khóa bởi Admin.');
        }
        return setSession('mod', mod.email, mod.name);
      }

      const user = getUsers().find(u => u.email.toLowerCase() === normalizedEmail);
      if (user && rawPassword === user.password) {
        return setSession('user', user.email, user.name);
      }

      throw new Error('Email hoặc mật khẩu không đúng.');
    }

    function getValidSession() {
      const session = getSession();
      if (!session) return null;
      const email = String(session.email || '').toLowerCase();
      if (session.role === 'mod') {
        const mod = getMods().find(m => m.email.toLowerCase() === email);
        if (!mod || !mod.active) {
          clearSession();
          return null;
        }
      } else if (session.role === 'user') {
        const user = getUsers().find(u => u.email.toLowerCase() === email);
        if (!user) {
          clearSession();
          return null;
        }
      }
      return session;
    }

    function requireAuth(opts) {
      const session = getValidSession();
      if (typeof window === 'undefined') return session;
      if (!session) {
        const file = window.location.pathname.split('/').pop() || 'index.html';
        const candidate = file + (window.location.search || '');
        const safeNext = sanitizeNextPath(candidate, 'admin');
        const nextParam = safeNext ? `&next=${encodeURIComponent(safeNext.replace(/^\.\//, ''))}` : '';
        window.location.replace(`./login.html?reason=auth${nextParam}`);
        return null;
      }
      if (opts && Array.isArray(opts.allowedRoles) && !opts.allowedRoles.includes(session.role)) {
        window.location.replace('./index.html?reason=forbidden');
        return null;
      }
      return session;
    }

    function syncNavAuth(doc) {
      const targetDoc = doc || (typeof document !== 'undefined' ? document : null);
      if (!targetDoc) return;
      syncNavBadge(targetDoc);

      const session = getValidSession();
      const navLinks = targetDoc.querySelector('.nav-links');
      const adminLink = targetDoc.querySelector('.nav-links a[href="./admin.html"]');
      if (adminLink) {
        if (session && session.role === 'admin') {
          adminLink.hidden = false;
          adminLink.textContent = 'Quản trị';
        } else if (session && session.role === 'mod') {
          adminLink.hidden = false;
          adminLink.textContent = 'Kiểm duyệt';
        } else {
          adminLink.hidden = true;
        }
      }
      if (!navLinks || !session) return;

      let userBox = navLinks.querySelector('.nav-user');
      if (!userBox) {
        userBox = targetDoc.createElement('div');
        userBox.className = 'nav-user';
        navLinks.appendChild(userBox);
      }

      const roleLabel = session.role === 'admin' ? 'ADMIN' : (session.role === 'mod' ? 'MOD' : 'SV');
      const roleClass = session.role === 'admin' ? 'is-admin' : (session.role === 'mod' ? 'is-mod' : 'is-user');
      userBox.innerHTML = `
        <span class="nav-user-name">${escapeHtml(session.name || session.email)}</span>
        <span class="nav-role-tag ${roleClass}">${roleLabel}</span>
        <button class="btn btn-sm btn-secondary nav-logout-btn" type="button">Đăng xuất</button>`;

      const logoutBtn = userBox.querySelector('.nav-logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
          clearSession();
          if (typeof window !== 'undefined') window.location.href = './login.html';
        });
      }
    }

    function bumpModReviewed(sessionEmail) {
      if (!sessionEmail) return;
      const mods = getMods();
      const target = mods.find(m => m.email.toLowerCase() === String(sessionEmail).toLowerCase());
      if (target) {
        target.reviewedCount = (Number(target.reviewedCount) || 0) + 1;
        writeJson(KEYS.mods, mods);
      }
    }

    function addPending(input) {
      const name = String(input.name || '').trim();
      const address = String(input.address || '').trim();
      if (name.length < 3 || address.length < 8) {
        throw new Error('Tên địa điểm (>= 3 ký tự) và địa chỉ (>= 8 ký tự) là bắt buộc.');
      }
      const openHours = input.isOpen24h
        ? 'Mở cửa 24/7'
        : `${input.openTime || '07:30'} – ${input.closeTime || '22:30'}`;
      const openType = inferOpenType(input.isOpen24h, input.openTime, input.closeTime);
      const price = input.pricingModel === 'free_library' ? 0 : Math.max(0, Number(input.pricePerSession) || 0);

      const record = {
        id: 'pend-' + slugify(name) + '-' + Date.now().toString(36).slice(-4),
        name,
        spaceModel: MODEL_IMAGES[input.spaceModel] ? input.spaceModel : 'study_hub',
        address,
        district: inferDistrict(address),
        googleMapsUrl: sanitizeHttpUrl(input.googleMapsUrl),
        websiteUrl: sanitizeHttpUrl(input.websiteUrl),
        openHours,
        openType,
        pricingModel: input.pricingModel || 'session_pack',
        minSessionPriceVnd: price,
        outletsLevel: input.outletsLevel || 'most_tables',
        specialPerks: normalizePerks(input.specialPerks),
        groupSupport: String(input.groupSupport) === 'true' || input.groupSupport === true,
        confirmQuietPolicy: Boolean(input.confirmQuietPolicy),
        contributorEmail: String(input.contributorEmail || '').trim(),
        peakNotes: String(input.peakNotes || '').trim().slice(0, 300),
        submittedAt: todayIso(),
        status: 'pending',
      };

      const pending = getPending();
      pending.unshift(record);
      writeJson(KEYS.pending, pending);
      return record;
    }

    function approvePending(role, pendingId, reviewerEmail) {
      assertPermission(role, 'approve_pending');
      const pending = getPending();
      const idx = pending.findIndex(p => p.id === pendingId);
      if (idx === -1) throw new Error('Không tìm thấy đề xuất chờ duyệt.');
      const [item] = pending.splice(idx, 1);
      const approved = getApproved();
      const space = pendingToApproved(item);
      approved.unshift(space);
      writeJson(KEYS.pending, pending);
      writeJson(KEYS.approved, approved);
      bumpModReviewed(reviewerEmail);
      return space;
    }

    function rejectPending(role, pendingId, reason, reviewerEmail) {
      assertPermission(role, 'reject_pending');
      const pending = getPending();
      const idx = pending.findIndex(p => p.id === pendingId);
      if (idx === -1) throw new Error('Không tìm thấy đề xuất chờ duyệt.');
      const [item] = pending.splice(idx, 1);
      const rejected = getRejected();
      const rejectedItem = Object.assign({}, item, {
        status: 'rejected',
        rejectedAt: todayIso(),
        rejectedBy: role,
        rejectReason: String(reason || '').trim() || 'Chưa đáp ứng tiêu chí không gian học tập yên tĩnh.',
      });
      rejected.unshift(rejectedItem);
      writeJson(KEYS.pending, pending);
      writeJson(KEYS.rejected, rejected);
      bumpModReviewed(reviewerEmail);
      return rejectedItem;
    }

    function updateSpace(role, spaceId, patch) {
      assertPermission(role, 'edit_space');
      const spaces = getApproved();
      const target = spaces.find(s => s.id === spaceId);
      if (!target) throw new Error('Không tìm thấy địa điểm.');
      if (patch.name !== undefined && String(patch.name).trim().length >= 3) {
        target.name = String(patch.name).trim();
      }
      if (patch.minSessionPriceVnd !== undefined) {
        const price = Math.max(0, Number(patch.minSessionPriceVnd) || 0);
        target.minSessionPriceVnd = price;
        if (Array.isArray(target.pricingPackages) && target.pricingPackages.length > 0) {
          target.pricingPackages[0].priceVnd = price;
          target.pricingPackages[0].priceLabel = price <= 0 ? 'Miễn phí' : formatVnd(price) + ' / buổi';
        }
      }
      if (patch.websiteUrl !== undefined) {
        target.websiteUrl = sanitizeHttpUrl(patch.websiteUrl);
      }
      if (patch.surveyUpdatedAt !== undefined && String(patch.surveyUpdatedAt).trim()) {
        target.surveyUpdatedAt = String(patch.surveyUpdatedAt).trim();
      }
      if (patch.openHours !== undefined && String(patch.openHours).trim() && Array.isArray(target.branches) && target.branches[0]) {
        target.branches[0].openHours = String(patch.openHours).trim();
        if (/24\s*\/\s*7/i.test(target.branches[0].openHours)) {
          target.branches[0].openType = '24h';
        }
      }
      writeJson(KEYS.approved, spaces);
      return target;
    }

    function createApprovedSpace(role, input) {
      assertPermission(role, 'create_space');
      const name = String(input.name || '').trim();
      const address = String(input.address || '').trim();
      if (name.length < 3 || address.length < 8) {
        throw new Error('Tên địa điểm (>= 3 ký tự) và địa chỉ (>= 8 ký tự) là bắt buộc.');
      }
      const space = pendingToApproved(Object.assign({}, input, {
        openHours: input.openHours || '07:30 – 22:30',
        openType: /24\s*\/\s*7/i.test(input.openHours || '') ? '24h' : (input.openType || 'regular'),
      }));
      const spaces = getApproved();
      spaces.unshift(space);
      writeJson(KEYS.approved, spaces);
      return space;
    }

    function deleteSpace(role, spaceId) {
      assertPermission(role, 'delete_space');
      const spaces = getApproved();
      const next = spaces.filter(s => s.id !== spaceId);
      if (next.length === spaces.length) throw new Error('Không tìm thấy địa điểm cần xóa.');
      writeJson(KEYS.approved, next);
      const saved = readJson(KEYS.saved, DEFAULT_SAVED_IDS);
      if (Array.isArray(saved) && saved.includes(spaceId)) {
        writeJson(KEYS.saved, saved.filter(id => id !== spaceId));
      }
      return true;
    }

    function restoreRejected(role, rejectedId) {
      assertPermission(role, 'restore_rejected');
      const rejected = getRejected();
      const idx = rejected.findIndex(r => r.id === rejectedId);
      if (idx === -1) throw new Error('Không tìm thấy bản ghi đã từ chối.');
      const [item] = rejected.splice(idx, 1);
      const restored = Object.assign({}, item, { status: 'pending' });
      delete restored.rejectReason;
      delete restored.rejectedAt;
      delete restored.rejectedBy;
      const pending = getPending();
      pending.unshift(restored);
      writeJson(KEYS.rejected, rejected);
      writeJson(KEYS.pending, pending);
      return restored;
    }

    function deleteRejected(role, rejectedId) {
      assertPermission(role, 'delete_rejected');
      const rejected = getRejected();
      const next = rejected.filter(r => r.id !== rejectedId);
      if (next.length === rejected.length) throw new Error('Không tìm thấy bản ghi cần xóa.');
      writeJson(KEYS.rejected, next);
      return true;
    }

    function addMod(role, input) {
      assertPermission(role, 'manage_mods');
      const name = String(input.name || '').trim();
      const email = String(input.email || '').trim().toLowerCase();
      const area = String(input.area || '').trim() || 'Toàn khu vực TP.HCM';
      if (name.length < 2 || !email.includes('@')) {
        throw new Error('Họ tên và email hợp lệ là bắt buộc.');
      }
      const mods = getMods();
      if (mods.some(m => m.email.toLowerCase() === email)) {
        throw new Error('Email kiểm duyệt viên này đã tồn tại.');
      }
      const mod = {
        id: 'mod-' + slugify(name) + '-' + Date.now().toString(36).slice(-3),
        name,
        email,
        password: String(input.password || '').trim() || 'mod123',
        area,
        active: true,
        reviewedCount: 0,
      };
      mods.push(mod);
      writeJson(KEYS.mods, mods);
      return mod;
    }

    function toggleModStatus(role, modId) {
      assertPermission(role, 'manage_mods');
      const mods = getMods();
      const target = mods.find(m => m.id === modId);
      if (!target) throw new Error('Không tìm thấy kiểm duyệt viên.');
      target.active = !target.active;
      writeJson(KEYS.mods, mods);
      return target;
    }

    function deleteMod(role, modId) {
      assertPermission(role, 'manage_mods');
      const mods = getMods();
      const next = mods.filter(m => m.id !== modId);
      if (next.length === mods.length) throw new Error('Không tìm thấy kiểm duyệt viên.');
      writeJson(KEYS.mods, next);
      return true;
    }

    function resetAll(role) {
      assertPermission(role, 'reset_demo');
      writeJson(KEYS.approved, baseSpaces);
      writeJson(KEYS.pending, DEFAULT_PENDING);
      writeJson(KEYS.rejected, DEFAULT_REJECTED);
      writeJson(KEYS.mods, DEFAULT_MODS);
      writeJson(KEYS.users, DEFAULT_USERS);
      writeJson(KEYS.saved, DEFAULT_SAVED_IDS);
    }

    return {
      KEYS,
      can,
      escapeHtml,
      sanitizeHttpUrl,
      sanitizeNextPath,
      formatVnd,
      normalizeText,
      filterAndSortSpaces,
      getApproved,
      getPending,
      getRejected,
      getMods,
      getUsers,
      getSavedIds,
      isSaved,
      toggleSaved,
      removeSaved,
      syncNavBadge,
      syncNavAuth,
      getSession,
      getValidSession,
      requireAuth,
      setSession,
      clearSession,
      registerUser,
      authenticate,
      addPending,
      approvePending,
      rejectPending,
      updateSpace,
      createApprovedSpace,
      deleteSpace,
      restoreRejected,
      deleteRejected,
      addMod,
      toggleModStatus,
      deleteMod,
      resetAll,
    };
  }

  let defaultStorage = null;
  try {
    defaultStorage = typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    defaultStorage = null;
  }

  const defaultSpaces = root && Array.isArray(root.STUDYSPOT_DEFAULT_SPACES)
    ? root.STUDYSPOT_DEFAULT_SPACES
    : [];

  const api = createStore(defaultStorage, defaultSpaces);
  api.createStore = createStore;
  api.DEFAULT_PENDING = DEFAULT_PENDING;
  api.DEFAULT_REJECTED = DEFAULT_REJECTED;
  api.DEFAULT_MODS = DEFAULT_MODS;
  api.DEFAULT_USERS = DEFAULT_USERS;
  api.DEFAULT_ADMIN_ACCOUNT = DEFAULT_ADMIN_ACCOUNT;
  api.DEFAULT_SAVED_IDS = DEFAULT_SAVED_IDS;
  api.normalizeText = normalizeText;
  api.sanitizeNextPath = sanitizeNextPath;
  api.filterAndSortSpaces = filterAndSortSpaces;
  return api;
}));
