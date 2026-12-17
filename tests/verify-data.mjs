import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

// 1. Đảm bảo đã loại bỏ hoàn toàn JavaScript (Hướng A — thuần HTML5 + CSS3)
assert.equal(fs.existsSync(path.join(root, 'js', 'app.js')), false, 'Không được tồn tại js/app.js');
assert.equal(fs.existsSync(path.join(root, 'data', 'spaces-fallback.js')), false, 'Không được tồn tại data/spaces-fallback.js');

const htmlFiles = ['index.html', 'detail.html', 'contribute.html', 'saved.html'];
for (const file of htmlFiles) {
  const content = fs.readFileSync(path.join(root, file), 'utf8');
  assert.equal(content.toLowerCase().includes('<script'), false, `${file} không được chứa thẻ <script>`);
}

// 2. Kiểm tra dataset tham chiếu data/spaces.json và file ảnh SVG
const spaces = JSON.parse(fs.readFileSync(path.join(root, 'data', 'spaces.json'), 'utf8'));
assert.equal(spaces.length, 8, 'Dataset tham chiếu phải có đúng 8 địa điểm');
for (const space of spaces) {
  assert.equal(space.status, 'approved');
  assert.ok(fs.existsSync(path.join(root, space.image)), `Thiếu file ảnh: ${space.image}`);
}

// 3. Kiểm tra nội dung HTML5 ngữ nghĩa tĩnh có mặt trực tiếp trong cả 4 trang
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cardMatches = indexHtml.match(/<article[\s\S]*?class="space-card"/g) || [];
assert.equal(cardMatches.length, 8, 'index.html phải chứa sẵn 8 thẻ <article class="space-card">');
for (const id of ['f-model-hub', 'f-open-late', 'f-open-24h', 'f-group', 'f-outlets', 'f-perks', 'f-budget']) {
  assert.ok(indexHtml.includes(`id="${id}"`), `index.html thiếu bộ lọc id="${id}"`);
}

const detailHtml = fs.readFileSync(path.join(root, 'detail.html'), 'utf8');
const branchPanelMatches = detailHtml.match(/class="branch-panel"/g) || [];
assert.equal(branchPanelMatches.length, 3, 'detail.html phải chứa sẵn 3 panel cơ sở của Way Station Hub');
assert.ok(detailHtml.includes('<table') && detailHtml.includes('<thead') && detailHtml.includes('<tbody'), 'detail.html thiếu bảng giá <table>');
assert.ok(detailHtml.includes('target="_blank" rel="noopener noreferrer"'), 'detail.html thiếu liên kết ngoài an toàn tới website/Maps');

const contributeHtml = fs.readFileSync(path.join(root, 'contribute.html'), 'utf8');
const fieldsetMatches = contributeHtml.match(/<fieldset>/g) || [];
assert.equal(fieldsetMatches.length, 3, 'contribute.html phải có đủ 3 <fieldset>');
assert.ok(contributeHtml.includes('action="#pending-confirm"'), 'contribute.html phải dùng action="#pending-confirm"');
assert.ok(contributeHtml.includes('confirmQuietPolicy'), 'contribute.html thiếu checkbox xác nhận nội quy');

const savedHtml = fs.readFileSync(path.join(root, 'saved.html'), 'utf8');
const thMatches = savedHtml.match(/<th scope="col">/g) || [];
assert.equal(thMatches.length, 8, 'saved.html phải có đủ 8 cột <th scope="col">');
const savedRows = savedHtml.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1]?.match(/<tr>/g) || [];
assert.equal(savedRows.length, 3, 'saved.html phải có sẵn 3 dòng địa điểm mẫu trong <tbody>');
assert.ok(savedHtml.includes('id="saved-empty-state"'), 'saved.html thiếu khối minh họa Empty State');

// 4. Kiểm tra CSS pure interactivity rules
const css = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
assert.ok(css.includes('.catalog-scope:has(#f-model-hub:checked)'), 'styles.css thiếu rule lọc CSS :has()');
assert.ok(css.includes('.branch-scope:has(#branch-q10:checked)'), 'styles.css thiếu rule đổi chi nhánh CSS :has()');
assert.ok(css.includes('.pending-banner:target'), 'styles.css thiếu rule .pending-banner:target');

console.log('ALL PURE HTML+CSS CHECKS PASSED: 0 scripts, 8 static cards, 3 branch panels, 3 fieldsets, 8-col comparison table.');
