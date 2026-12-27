import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

// 1. Parity check: data/spaces.json vs js/spaces-data.js
const jsonSpaces = JSON.parse(fs.readFileSync(path.join(root, 'data', 'spaces.json'), 'utf8'));
const jsSpaces = require(path.join(root, 'js', 'spaces-data.js'));
assert.deepEqual(jsSpaces, jsonSpaces, 'js/spaces-data.js phải khớp hoàn toàn với data/spaces.json');
assert.equal(jsonSpaces.length, 8, 'Dataset tham chiếu phải có đúng 8 địa điểm');
assert.equal(new Set(jsonSpaces.map(s => s.image)).size, 8, 'Cả 8 địa điểm phải có ảnh riêng biệt');
for (const space of jsonSpaces) {
  assert.equal(space.status, 'approved');
  assert.ok(fs.existsSync(path.join(root, space.image)), `Thiếu file ảnh: ${space.image}`);
}

// 2. Unit tests for js/store.js with in-memory storage
const StoreModule = require(path.join(root, 'js', 'store.js'));
function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => map.set(key, String(val)),
    removeItem: key => map.delete(key),
  };
}

const mem = createMemoryStorage();
const store = StoreModule.createStore(mem, jsonSpaces);

// 2a. Role permission matrix
assert.equal(store.can('mod', 'approve_pending'), true);
assert.equal(store.can('mod', 'reject_pending'), true);
assert.equal(store.can('mod', 'edit_space'), true);
assert.equal(store.can('mod', 'delete_space'), true);
assert.equal(store.can('mod', 'restore_rejected'), false);
assert.equal(store.can('mod', 'manage_mods'), false);
assert.equal(store.can('admin', 'delete_space'), true);
assert.equal(store.can('admin', 'restore_rejected'), true);
assert.equal(store.can('admin', 'manage_mods'), true);
assert.equal(store.can('admin', 'create_space'), true);

// 2b. Safe URL sanitizer, HTML escaping & Vietnamese text normalization
// Also verify non-destructive localStorage migration from old generic SVGs -> new JPGs
const legacyMem = createMemoryStorage();
const legacySpaces = jsonSpaces.map(s => ({ ...s, image: 'assets/img/study-hub.svg' }));
legacySpaces[0].minSessionPriceVnd = 49000;
legacyMem.setItem(store.KEYS.approved, JSON.stringify(legacySpaces));
const legacyStore = StoreModule.createStore(legacyMem, jsonSpaces);
const migrated = legacyStore.getApproved();
assert.equal(migrated[0].image, 'assets/img/ways-station-hub.jpg', 'Phải tự nâng cấp ảnh SVG cũ sang JPG mới');
assert.equal(migrated[0].minSessionPriceVnd, 49000, 'Không được ghi đè chỉnh sửa giá của người dùng');

assert.equal(store.sanitizeHttpUrl('javascript:alert(1)'), '');
assert.equal(store.sanitizeHttpUrl('data:text/html,<script>x</script>'), '');
assert.equal(store.sanitizeHttpUrl('https://waysstation.vn'), 'https://waysstation.vn');
assert.equal(store.escapeHtml('<img src=x onerror="1">'), '&lt;img src=x onerror=&quot;1&quot;&gt;');
assert.equal(store.normalizeText('ĐH Bách Khoa'), 'dh bach khoa');

// 2c. Search, Filter & Sort helpers
const byCampus = store.filterAndSortSpaces(jsonSpaces, { query: 'bach khoa' });
assert.ok(
  byCampus.some(s => s.id === 'thu-vien-trung-tam-dhqg' || s.id === 'chidori-coffee-in-bed'),
  'Tìm không dấu "bach khoa" phải ra Thư viện Trung tâm ĐHQG-HCM hoặc Chidori'
);

const byPerk = store.filterAndSortSpaces(jsonSpaces, { query: 'nuoc loc' });
assert.ok(byPerk.length >= 2, 'Tìm "nuoc loc" phải ra ít nhất 2 địa điểm');

const noWebsiteVenue = jsonSpaces.find(s => s.id === 'the-workstation-coffee');
assert.equal(noWebsiteVenue.websiteUrl, '', 'The Workstation Coffee phải để trống websiteUrl để giữ test case fallback Google Maps');

const over50kVenue = jsonSpaces.find(s => s.id === 'chidori-coffee-in-bed');
assert.ok(over50kVenue.minSessionPriceVnd > 50000, 'Chidori phải có giá > 50k để kiểm thử lọc maxPrice50k');
const budgetSpaces = store.filterAndSortSpaces(jsonSpaces, { maxPrice50k: true });
assert.equal(budgetSpaces.some(s => s.id === 'chidori-coffee-in-bed'), false, 'Lọc <= 50k phải loại bỏ Chidori');

const open24h = store.filterAndSortSpaces(jsonSpaces, { openType: '24h', hasGroupZone: true, maxPrice50k: true });
assert.ok(open24h.length >= 2, 'Lọc 24/7 + khu nhóm + <=50k phải có kết quả');
assert.ok(open24h.every(s => s.minSessionPriceVnd <= 50000));

const sortedByPrice = store.filterAndSortSpaces(jsonSpaces, { sort: 'price_asc' });
assert.equal(sortedByPrice[0].minSessionPriceVnd, 0, 'Sắp xếp price_asc phải đưa địa điểm miễn phí lên đầu');

const sortedByOpen = store.filterAndSortSpaces(jsonSpaces, { sort: 'open_late' });
assert.ok(sortedByOpen[0].branches.some(b => b.openType === '24h'), 'Sắp xếp open_late phải ưu tiên quán 24/7');

const noResults = store.filterAndSortSpaces(jsonSpaces, { query: 'khong-ton-tai-xyz-999' });
assert.equal(noResults.length, 0);

// 2d. Saved spaces flow & cascade cleanup on delete
assert.equal(store.getSavedIds().length, 3, 'Mặc định có 3 địa điểm đã lưu');
assert.equal(store.isSaved('ways-station-hub'), true);
const toggledOff = store.toggleSaved('ways-station-hub');
assert.equal(toggledOff.saved, false);
assert.equal(store.isSaved('ways-station-hub'), false);
const toggledOn = store.toggleSaved('ways-station-hub');
assert.equal(toggledOn.saved, true);
assert.equal(store.removeSaved('three-oclock-24h').includes('three-oclock-24h'), false);

// 2e. Pending submission -> Mod approve -> Approved count +1 and Mod reviewedCount +1
const initialApprovedCount = store.getApproved().length;
const initialModReviews = store.getMods().find(m => m.email === 'minhanh.mod@studyspot.edu.vn').reviewedCount;
const addedPending = store.addPending({
  name: 'Study Corner Q5',
  spaceModel: 'study_hub',
  address: '227 Nguyễn Văn Cừ, P.4, Quận 5, TP.HCM',
  googleMapsUrl: 'https://maps.google.com/?q=227+Nguyen+Van+Cu',
  websiteUrl: 'https://studycorner.vn',
  openTime: '07:30',
  closeTime: '23:00',
  isOpen24h: false,
  confirmQuietPolicy: true,
  pricingModel: 'session_pack',
  pricePerSession: 42000,
  outletsLevel: 'all_tables',
  specialPerks: 'Nước lọc miễn phí, Gửi xe miễn phí',
  groupSupport: 'true',
  contributorEmail: 'sv@hcmus.edu.vn',
  peakNotes: 'Đông 18:00–21:00',
});
assert.equal(store.getPending().some(p => p.id === addedPending.id), true);

const approvedSpace = store.approvePending('mod', addedPending.id, 'minhanh.mod@studyspot.edu.vn');
assert.equal(store.getApproved().length, initialApprovedCount + 1);
assert.equal(store.getPending().some(p => p.id === addedPending.id), false);
assert.equal(store.getMods().find(m => m.email === 'minhanh.mod@studyspot.edu.vn').reviewedCount, initialModReviews + 1);

// 2f. Reject pending by Mod -> Rejected with reason
const secondPending = store.getPending()[0];
const rejItem = store.rejectPending('mod', secondPending.id, 'Không đạt chuẩn yên tĩnh', 'minhanh.mod@studyspot.edu.vn');
assert.equal(rejItem.rejectReason, 'Không đạt chuẩn yên tĩnh');
assert.equal(store.getRejected().some(r => r.id === secondPending.id), true);

// 2g. Mod can edit price/hours and delete closed spaces, cannot create/restore/manage mods
store.updateSpace('mod', approvedSpace.id, { minSessionPriceVnd: 49000, openHours: 'Mở cửa 24/7' });
const updated = store.getApproved().find(s => s.id === approvedSpace.id);
assert.equal(updated.minSessionPriceVnd, 49000);
assert.equal(updated.branches[0].openType, '24h');

assert.throws(() => store.createApprovedSpace('mod', { name: 'Y', address: 'TP.HCM' }), /Không có quyền/);
assert.throws(() => store.restoreRejected('mod', rejItem.id), /Không có quyền/);
assert.throws(() => store.addMod('mod', { name: 'X', email: 'x@edu.vn' }), /Không có quyền/);

// 2h. Mod delete cascades saved ID cleanup; Admin also keeps full permissions
store.toggleSaved(approvedSpace.id);
assert.equal(store.isSaved(approvedSpace.id), true);
assert.equal(store.deleteSpace('mod', approvedSpace.id), true);
assert.equal(store.isSaved(approvedSpace.id), false);
assert.equal(store.getApproved().length, initialApprovedCount);

const restored = store.restoreRejected('admin', rejItem.id);
assert.equal(restored.status, 'pending');
assert.equal(store.getPending().some(p => p.id === rejItem.id), true);

const newMod = store.addMod('admin', { name: 'Lê Hoàng Nam', email: 'nam.mod@studyspot.edu.vn', password: 'secret', area: 'Quận 5' });
assert.equal(newMod.active, true);
assert.equal(store.toggleModStatus('admin', newMod.id).active, false);
assert.throws(() => store.authenticate('nam.mod@studyspot.edu.vn', 'secret'), /tạm khóa/);
assert.equal(store.toggleModStatus('admin', newMod.id).active, true);
const customModSession = store.authenticate('nam.mod@studyspot.edu.vn', 'secret');
assert.equal(customModSession.role, 'mod');
assert.equal(store.getValidSession().email, 'nam.mod@studyspot.edu.vn');
// Locking an active Mod invalidates their session immediately
store.toggleModStatus('admin', newMod.id);
assert.equal(store.getValidSession(), null);
assert.equal(store.deleteMod('admin', newMod.id), true);

// 2i. Authentication checks (Admin / Mod / Student / wrong password)
const adminSession = store.authenticate('admin@studyspot.edu.vn', 'admin123');
assert.equal(adminSession.role, 'admin');
assert.throws(() => store.authenticate('admin@studyspot.edu.vn', 'wrong'), /không đúng/);
const modSession = store.authenticate('minhanh.mod@studyspot.edu.vn', 'mod123');
assert.equal(modSession.role, 'mod');
const defaultStudent = store.authenticate('sinhvien@student.edu.vn', 'sv1234');
assert.equal(defaultStudent.role, 'user');
assert.equal(store.can('user', 'view_dashboard'), false);

// 2j. Student registration & validation
assert.throws(() => store.registerUser({ name: 'A', email: 'a@b.vn', password: 'password', confirmPassword: 'password' }), /ít nhất 2 ký tự/);
assert.throws(() => store.registerUser({ name: 'Khoa', email: 'khoa@sv.edu.vn', password: '123', confirmPassword: '123' }), /ít nhất 6 ký tự/);
assert.throws(() => store.registerUser({ name: 'Khoa', email: 'khoa@sv.edu.vn', password: 'password1', confirmPassword: 'password2' }), /không khớp/);
assert.throws(() => store.registerUser({ name: 'Dup Admin', email: 'admin@studyspot.edu.vn', password: 'password1', confirmPassword: 'password1' }), /đã được đăng ký/);
assert.throws(() => store.registerUser({ name: 'Dup Mod', email: 'minhanh.mod@studyspot.edu.vn', password: 'password1', confirmPassword: 'password1' }), /đã được đăng ký/);
const regSession = store.registerUser({ name: 'Trần Minh Khoa', email: 'khoa@student.edu.vn', password: 'password123', confirmPassword: 'password123' });
assert.equal(regSession.role, 'user');
assert.equal(store.getValidSession().email, 'khoa@student.edu.vn');
assert.throws(() => store.registerUser({ name: 'Dup User', email: 'khoa@student.edu.vn', password: 'password123', confirmPassword: 'password123' }), /đã được đăng ký/);
assert.equal(store.authenticate('khoa@student.edu.vn', 'password123').name, 'Trần Minh Khoa');

// 2k. Safe redirect sanitizer (prevent open redirect & block user -> admin.html)
assert.equal(store.sanitizeNextPath('https://evil.com', 'user'), './index.html');
assert.equal(store.sanitizeNextPath('//evil.com/path', 'admin'), './admin.html');
assert.equal(store.sanitizeNextPath('javascript:alert(1)', 'user'), './index.html');
assert.equal(store.sanitizeNextPath('admin.html', 'user'), './index.html');
assert.equal(store.sanitizeNextPath('admin.html', 'mod'), './admin.html');
assert.equal(store.sanitizeNextPath('detail.html?id=ways-station-hub', 'user'), './detail.html?id=ways-station-hub');

// 3. Structural HTML & CSS checks across all 6 pages
const protectedPages = ['index.html', 'detail.html', 'contribute.html', 'saved.html', 'admin.html'];
for (const file of protectedPages) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('./admin.html'), `${file} thiếu liên kết tới ./admin.html trên thanh điều hướng`);
  assert.ok(html.includes('href="./css/styles.css"'), `${file} thiếu stylesheet ./css/styles.css`);
  assert.ok(html.includes('./js/store.js'), `${file} thiếu script ./js/store.js`);
}

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.equal((indexHtml.match(/<article[\s\S]*?class="space-card"/g) || []).length, 8);
assert.ok(indexHtml.includes('id="index-empty-state"'), 'index.html thiếu #index-empty-state');
assert.ok(indexHtml.includes('./js/index-sync.js'), 'index.html thiếu script index-sync.js');

const detailHtml = fs.readFileSync(path.join(root, 'detail.html'), 'utf8');
assert.ok(detailHtml.includes('id="detail-root"'), 'detail.html thiếu #detail-root');
assert.ok(detailHtml.includes('./js/detail.js'), 'detail.html thiếu script detail.js');
assert.equal((detailHtml.match(/class="branch-panel"/g) || []).length, 3);
assert.ok(detailHtml.includes('target="_blank" rel="noopener noreferrer"'));

const contributeHtml = fs.readFileSync(path.join(root, 'contribute.html'), 'utf8');
assert.equal((contributeHtml.match(/<fieldset>/g) || []).length, 3);
assert.ok(contributeHtml.includes('./js/contribute.js'), 'contribute.html thiếu script contribute.js');

const savedHtml = fs.readFileSync(path.join(root, 'saved.html'), 'utf8');
assert.equal((savedHtml.match(/<th scope="col">/g) || []).length, 8);
assert.ok(savedHtml.includes('./js/saved.js'), 'saved.html thiếu script saved.js');

const loginHtml = fs.readFileSync(path.join(root, 'login.html'), 'utf8');
for (const id of ['tab-login', 'tab-register', 'login-form', 'login-email', 'login-password', 'login-error', 'toggle-password', 'register-form', 'reg-name', 'reg-email', 'reg-password', 'reg-confirm']) {
  assert.ok(loginHtml.includes(`id="${id}"`), `login.html thiếu id="${id}"`);
}
assert.ok(loginHtml.includes('./js/login.js') && loginHtml.includes('./js/store.js'));
assert.equal(loginHtml.includes('href="./admin.html"'), false, 'login.html không được hiển thị link Quản trị khi chưa đăng nhập');

for (const jsFile of ['index-sync.js', 'detail.js', 'saved.js', 'contribute.js', 'admin.js']) {
  const src = fs.readFileSync(path.join(root, 'js', jsFile), 'utf8');
  assert.ok(src.includes('store.requireAuth('), `${jsFile} phải kiểm tra đăng nhập qua store.requireAuth()`);
}

for (const file of ['index.html', 'detail.html', 'contribute.html', 'saved.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('href="./admin.html" hidden'), `${file} phải ẩn link Quản trị mặc định cho đến khi xác thực quyền`);
}

const adminHtml = fs.readFileSync(path.join(root, 'admin.html'), 'utf8');
for (const id of ['admin-dashboard', 'panel-pending', 'panel-approved', 'panel-rejected', 'panel-mods', 'edit-space-dialog', 'add-space-dialog', 'mod-password', 'kpi-card-mods', 'tab-mods']) {
  assert.ok(adminHtml.includes(`id="${id}"`), `admin.html thiếu id="${id}"`);
}
assert.ok(adminHtml.includes('id="kpi-card-mods" class="kpi-card" hidden'), 'admin.html phải ẩn thẻ KPI Mod mặc định');
assert.ok(adminHtml.includes('data-tab="mods" hidden'), 'admin.html phải ẩn tab Quản lý Mod mặc định');
assert.equal(adminHtml.includes('switch-role-btn'), false, 'admin.html không được còn nút chuyển vai trò nhanh');
assert.equal(adminHtml.includes('id="auth-panel"'), false, 'admin.html không được còn form đăng nhập inline');
assert.ok(adminHtml.includes('./js/admin.js'));

const adminJs = fs.readFileSync(path.join(root, 'js', 'admin.js'), 'utf8');
assert.equal(adminJs.includes('admin-only-tag'), false, 'admin.js không được hiện nhãn Chỉ Admin cho Mod');
assert.ok(adminJs.includes('els.tabMods.hidden = !canManageMods'), 'admin.js phải ẩn tab Quản lý Mod với Mod');
assert.ok(adminJs.includes('els.kpiCardMods.hidden = !canManageMods'), 'admin.js phải ẩn thẻ KPI Mod với Mod');

const css = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
assert.ok(/\[hidden\]\s*\{[^}]*display:\s*none\s*!important/.test(css), 'styles.css phải có [hidden] { display: none !important; }');
assert.ok(css.includes('.branch-panel.is-active'), 'styles.css thiếu .branch-panel.is-active');
assert.ok(css.includes('.auth-card') && css.includes('.auth-tabs') && css.includes('.nav-user'));

const indexSyncJs = fs.readFileSync(path.join(root, 'js', 'index-sync.js'), 'utf8');
assert.ok(indexSyncJs.includes('./detail.html?id='), 'index-sync.js phải dẫn sang ./detail.html?id=');

console.log('ALL WEEK 4 INTEGRATION CHECKS PASSED: parity, auth/register/redirect, search/filter/sort, saved flow, RBAC, and all 6 HTML pages verified.');
