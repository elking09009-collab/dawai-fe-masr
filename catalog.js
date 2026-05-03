/* ======================================================
   دوائي - Catalog Page JavaScript
   ====================================================== */

'use strict';

// Extended medicines database for catalog
const ALL_MEDICINES = [
  { id: 1,  name: 'باراسيتامول 500mg',    cat: 'pain',       catLabel: 'مسكنات الألم',   price: 12,  icon: '💊', desc: 'مسكن ألم وخافض حرارة مناسب للبالغين والأطفال. يُستخدم لتخفيف الصداع وآلام الأسنان والمفاصل.', available: true,  rating: 4.8, reviews: 210, active: 'باراسيتامول', dose: '500mg كل 4-6 ساعات', company: 'EIPICO', type: 'أقراص' },
  { id: 2,  name: 'أوميبرازول 20mg',       cat: 'stomach',    catLabel: 'الجهاز الهضمي', price: 35,  icon: '🫙', desc: 'مثبط مضخة البروتون، يُستخدم لعلاج حرقة المعدة والقرحة الهضمية وارتجاع المريء.', available: true,  rating: 4.7, reviews: 185, active: 'أوميبرازول', dose: '20mg مرة يومياً', company: 'GSK', type: 'كبسولات' },
  { id: 3,  name: 'أموكسيسيلين 500mg',     cat: 'antibiotics',catLabel: 'مضادات حيوية',  price: 48,  icon: '💉', desc: 'مضاد حيوي واسع المجال من عائلة البنسلين، يُستخدم لعلاج التهابات الجهاز التنفسي والجلد.', available: true,  rating: 4.6, reviews: 143, active: 'أموكسيسيلين', dose: '500mg 3 مرات يومياً', company: 'Pharco', type: 'كبسولات' },
  { id: 4,  name: 'فيتامين C 1000mg',      cat: 'vitamins',   catLabel: 'فيتامينات',      price: 60,  icon: '🍊', desc: 'يُعزز جهاز المناعة ويعمل مضاداً للأكسدة. يُستخدم للوقاية من نزلات البرد وتحسين امتصاص الحديد.', available: true,  rating: 4.9, reviews: 320, active: 'حمض الأسكوربيك', dose: '1000mg مرة يومياً', company: 'Vitamin World', type: 'أقراص فوارة' },
  { id: 5,  name: 'إيبوبروفين 400mg',      cat: 'pain',       catLabel: 'مسكنات الألم',   price: 22,  icon: '💊', desc: 'مسكن ومضاد للالتهابات من عائلة NSAIDs. يُستخدم للصداع وآلام العضلات والدورة الشهرية.', available: false, rating: 4.5, reviews: 177, active: 'إيبوبروفين',   dose: '400mg كل 6-8 ساعات', company: 'Pfizer', type: 'أقراص' },
  { id: 6,  name: 'أوميغا 3 — 1000mg',     cat: 'vitamins',   catLabel: 'فيتامينات',      price: 85,  icon: '🫐', desc: 'أحماض دهنية أساسية (EPA/DHA) تدعم صحة القلب والأوعية الدموية وصحة الدماغ والمفاصل.', available: true,  rating: 4.8, reviews: 256, active: 'EPA / DHA', dose: 'كبسولة واحدة يومياً', company: 'Now Foods', type: 'كبسولات هلامية' },
  { id: 7,  name: 'ميتفورمين 500mg',        cat: 'diabetes',   catLabel: 'السكري',         price: 30,  icon: '🔬', desc: 'خافض للسكر، يُستخدم لعلاج السكري من النوع الثاني. يُحسّن حساسية الأنسولين.', available: true,  rating: 4.6, reviews: 132, active: 'ميتفورمين هيدروكلوريد', dose: '500mg مرتين يومياً مع الأكل', company: 'EIPICO', type: 'أقراص' },
  { id: 8,  name: 'لوراتادين 10mg',         cat: 'stomach',    catLabel: 'مضاد للحساسية', price: 18,  icon: '🌿', desc: 'مضاد للهستامين من الجيل الثاني، لا يُسبب النعاس. يُستخدم لعلاج الحساسية والتهاب الأنف.', available: true,  rating: 4.7, reviews: 189, active: 'لوراتادين',    dose: '10mg مرة يومياً', company: 'Schering-Plough', type: 'أقراص' },
  { id: 9,  name: 'أسبرين 100mg',           cat: 'heart',      catLabel: 'القلب',          price: 15,  icon: '❤️', desc: 'مضاد تجلط، يُستخدم للوقاية من النوبات القلبية والسكتة الدماغية في المرضى المعرضين للخطر.', available: true,  rating: 4.8, reviews: 290, active: 'حمض أسيتيل ساليسيليك', dose: '100mg مرة يومياً', company: 'Bayer', type: 'أقراص معوية' },
  { id: 10, name: 'أملوديبين 5mg',          cat: 'heart',      catLabel: 'القلب',          price: 45,  icon: '💓', desc: 'حاصر قنوات الكالسيوم، يُستخدم لعلاج ضغط الدم المرتفع والذبحة الصدرية.', available: true,  rating: 4.5, reviews: 110, active: 'أملوديبين بيسيلات', dose: '5-10mg مرة يومياً', company: 'Pfizer', type: 'أقراص' },
  { id: 11, name: 'فيتامين D3 5000IU',     cat: 'vitamins',   catLabel: 'فيتامينات',      price: 95,  icon: '☀️', desc: 'يدعم صحة العظام والمناعة وامتصاص الكالسيوم. يُوصى به في حالات نقص فيتامين د.', available: true,  rating: 4.9, reviews: 380, active: 'كوليكالسيفيرول', dose: 'حبة واحدة أسبوعياً', company: 'Nature Made', type: 'كبسولات هلامية' },
  { id: 12, name: 'ديكلوفيناك 50mg',        cat: 'pain',       catLabel: 'مسكنات الألم',   price: 28,  icon: '💊', desc: 'مضاد قوي للالتهابات. يُستخدم لعلاج آلام المفاصل والروماتيزم والآلام ما بعد الجراحة.', available: true,  rating: 4.6, reviews: 167, active: 'ديكلوفيناك صوديوم', dose: '50mg مرتين يومياً', company: 'Novartis', type: 'أقراص' },
];

// Catalog state
const catalogState = {
  filtered: [...ALL_MEDICINES],
  view: 'grid',
  page: 1,
  perPage: 8,
  selectedCats: new Set(['all']),
  maxPrice: 500,
  cart: [],
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initCatalogHeader();
  renderCatalog();
  initCatalogSearch();
  initScrollAnimations();
  initScrollTop();
});

function initCatalogHeader() {
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      nav.classList.toggle('open');
    });
  }
}

// ===== RENDER CATALOG =====
function renderCatalog() {
  applyFilters();
}

function applyFilters() {
  const search = document.getElementById('catalogSearch')?.value.toLowerCase() || '';
  const availOnly = document.getElementById('availOnly')?.checked || false;
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 500);
  const sort = document.getElementById('sortSelect')?.value || 'default';

  let filtered = ALL_MEDICINES.filter(m => {
    const matchCat = catalogState.selectedCats.has('all') || catalogState.selectedCats.has(m.cat);
    const matchSearch = !search || m.name.toLowerCase().includes(search) || m.catLabel.toLowerCase().includes(search) || (m.active && m.active.toLowerCase().includes(search));
    const matchPrice = m.price <= maxPrice;
    const matchAvail = !availOnly || m.available;
    return matchCat && matchSearch && matchPrice && matchAvail;
  });

  // Sort
  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name, 'ar'));

  catalogState.filtered = filtered;
  catalogState.page = 1;
  displayPage();
}

function displayPage() {
  const grid = document.getElementById('catalogGrid');
  const empty = document.getElementById('catalogEmpty');
  const countEl = document.getElementById('catalogCount');
  if (!grid) return;

  const { filtered, page, perPage, view } = catalogState;
  const start = (page - 1) * perPage;
  const end = start + perPage;
  const pageItems = filtered.slice(start, end);

  grid.className = 'catalog-grid' + (view === 'list' ? ' list-view' : '');

  if (!pageItems.length) {
    grid.innerHTML = '';
    empty?.classList.remove('hidden');
    if (countEl) countEl.innerHTML = 'لا توجد نتائج';
    renderPagination(0);
    return;
  }

  empty?.classList.add('hidden');
  if (countEl) countEl.innerHTML = `عرض <strong>${pageItems.length}</strong> من <strong>${filtered.length}</strong> نتيجة`;

  grid.innerHTML = '';
  pageItems.forEach((med, i) => {
    const card = createCatalogCard(med, i);
    grid.appendChild(card);
  });

  renderPagination(filtered.length);
}

function createCatalogCard(med, idx) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.style.animationDelay = `${idx * 60}ms`;
  card.innerHTML = `
    <div class="product-card__img">
      <span style="font-size:3rem">${med.icon}</span>
      <button class="product-card__fav" onclick="toggleFav(event,${med.id})">
        <i class="fa-regular fa-heart"></i>
      </button>
    </div>
    <div class="product-card__body">
      <div class="product-card__cat">${med.catLabel}</div>
      <h3 class="product-card__name">${med.name}</h3>
      <p class="product-card__desc">${med.desc}</p>
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:12px;">
        <span style="color:#f59e0b;font-size:.8rem;">★ ${med.rating}</span>
        <span style="color:#94a3b8;font-size:.75rem;">(${med.reviews})</span>
        <span class="badge ${med.available ? 'badge--green' : 'badge--red'}" style="margin-right:auto;">
          ${med.available ? 'متوفر' : 'غير متوفر'}
        </span>
      </div>
      <div class="product-card__footer">
        <span class="product-card__price">${med.price} ج.م</span>
        <div style="display:flex;gap:8px;">
          <button class="product-card__add" onclick="openMedicineDetail(${med.id})" title="تفاصيل" style="background:var(--bg-section);color:var(--text-medium);">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button class="product-card__add" onclick="addToCartCatalog(${med.id})" title="أضف للطلب"
            ${!med.available ? 'disabled style="opacity:.4;cursor:not-allowed;"' : ''}>
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
  return card;
}

// ===== PAGINATION =====
function renderPagination(total) {
  const container = document.getElementById('catalogPagination');
  if (!container) return;
  const totalPages = Math.ceil(total / catalogState.perPage);
  if (totalPages <= 1) { container.innerHTML = ''; return; }

  container.innerHTML = '';

  // Prev
  const prev = document.createElement('button');
  prev.className = 'page-btn';
  prev.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
  prev.disabled = catalogState.page === 1;
  prev.addEventListener('click', () => changePage(catalogState.page - 1));
  container.appendChild(prev);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = 'page-btn' + (i === catalogState.page ? ' active' : '');
    btn.textContent = i;
    btn.addEventListener('click', () => changePage(i));
    container.appendChild(btn);
  }

  // Next
  const next = document.createElement('button');
  next.className = 'page-btn';
  next.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
  next.disabled = catalogState.page === totalPages;
  next.addEventListener('click', () => changePage(catalogState.page + 1));
  container.appendChild(next);
}

function changePage(page) {
  catalogState.page = page;
  displayPage();
  document.querySelector('.catalog-body')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== CATEGORY FILTER =====
function syncCategoryFilters(checkbox) {
  if (checkbox.value === 'all') {
    if (checkbox.checked) {
      catalogState.selectedCats.clear();
      catalogState.selectedCats.add('all');
      document.querySelectorAll('.check-label input[type="checkbox"]').forEach(cb => {
        if (cb.value !== 'all') cb.checked = false;
      });
    }
  } else {
    if (checkbox.checked) {
      catalogState.selectedCats.delete('all');
      document.querySelector('.check-label input[value="all"]').checked = false;
      catalogState.selectedCats.add(checkbox.value);
    } else {
      catalogState.selectedCats.delete(checkbox.value);
      if (catalogState.selectedCats.size === 0) {
        catalogState.selectedCats.add('all');
        document.querySelector('.check-label input[value="all"]').checked = true;
      }
    }
  }
  applyFilters();
}

// ===== PRICE RANGE =====
function updatePriceLabel(val) {
  const label = document.getElementById('priceLabel');
  if (label) label.textContent = `${parseInt(val).toLocaleString('ar-EG')} ج.م`;
  applyFilters();
}

// ===== VIEW TOGGLE =====
function setView(view) {
  catalogState.view = view;
  document.getElementById('gridView')?.classList.toggle('active', view === 'grid');
  document.getElementById('listView')?.classList.toggle('active', view === 'list');
  displayPage();
}

// ===== SIDEBAR TOGGLE (mobile) =====
function toggleSidebar() {
  document.getElementById('catalogSidebar')?.classList.toggle('open');
}

// ===== RESET FILTERS =====
function resetFilters() {
  document.getElementById('catalogSearch').value = '';
  document.getElementById('priceRange').value = 500;
  document.getElementById('priceLabel').textContent = '500 ج.م';
  document.getElementById('availOnly').checked = false;
  document.getElementById('sortSelect').value = 'default';
  catalogState.selectedCats.clear();
  catalogState.selectedCats.add('all');
  document.querySelectorAll('.check-label input[type="checkbox"]').forEach(cb => {
    cb.checked = cb.value === 'all';
  });
  applyFilters();
}

// ===== SEARCH =====
function initCatalogSearch() {
  const input = document.getElementById('catalogSearch');
  if (!input) return;
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(applyFilters, 250);
  });
}

// ===== MEDICINE DETAIL MODAL =====
function openMedicineDetail(id) {
  const med = ALL_MEDICINES.find(m => m.id === id);
  if (!med) return;
  const content = document.getElementById('medicineModalContent');
  if (!content) return;

  content.innerHTML = `
    <div class="med-detail__header">
      <div class="med-detail__icon">${med.icon}</div>
      <div>
        <div class="med-detail__title">${med.name}</div>
        <div class="med-detail__meta">
          <span class="badge ${med.available ? 'badge--green' : 'badge--red'}">${med.available ? 'متوفر' : 'غير متوفر'}</span>
          <span class="badge badge--blue">${med.catLabel}</span>
          <span style="color:#f59e0b;font-size:.88rem;">★ ${med.rating} (${med.reviews} تقييم)</span>
        </div>
      </div>
    </div>

    <div class="med-detail__tabs">
      <button class="med-tab active" onclick="switchMedTab(this,'tab-info')">معلومات عامة</button>
      <button class="med-tab" onclick="switchMedTab(this,'tab-dose')">الجرعة والاستخدام</button>
      <button class="med-tab" onclick="switchMedTab(this,'tab-warn')">التحذيرات</button>
    </div>

    <div id="tab-info" class="med-tab-content active">
      <div class="med-info-row"><span>الاسم التجاري</span><span>${med.name}</span></div>
      <div class="med-info-row"><span>المادة الفعالة</span><span>${med.active}</span></div>
      <div class="med-info-row"><span>الشركة المصنّعة</span><span>${med.company}</span></div>
      <div class="med-info-row"><span>الشكل الدوائي</span><span>${med.type}</span></div>
      <div class="med-info-row"><span>التصنيف</span><span>${med.catLabel}</span></div>
      <p style="margin-top:16px;font-size:.88rem;color:var(--text-light);line-height:1.8;">${med.desc}</p>
    </div>

    <div id="tab-dose" class="med-tab-content">
      <div class="med-info-row"><span>الجرعة الموصى بها</span><span>${med.dose}</span></div>
      <div class="med-info-row"><span>طريقة التناول</span><span>عن طريق الفم</span></div>
      <div class="med-info-row"><span>الحفظ</span><span>في مكان بارد وجاف بعيداً عن الضوء المباشر</span></div>
      <p style="margin-top:16px;font-size:.82rem;color:var(--danger);">⚠️ اتبع تعليمات الطبيب أو الصيدلاني دائماً ولا تتجاوز الجرعة المقررة.</p>
    </div>

    <div id="tab-warn" class="med-tab-content">
      <p style="font-size:.88rem;color:var(--text-medium);line-height:1.8;">
        • يُرجى استشارة الطبيب أو الصيدلاني قبل البدء في استخدام هذا الدواء.<br />
        • أخبر طبيبك بجميع الأدوية التي تتناولها حالياً لتفادي التفاعلات الدوائية.<br />
        • في حالة الحمل أو الرضاعة، يستلزم استشارة طبيب متخصص.<br />
        • احفظ الدواء بعيداً عن متناول الأطفال.<br />
        • في حالة ظهور أعراض جانبية غير عادية، توقف عن الاستخدام وراجع الطبيب.
      </p>
    </div>

    <div class="med-detail__footer">
      <button class="btn btn--outline" onclick="toggleFavById(${med.id})">
        <i class="fa-regular fa-heart"></i> أضف للمفضلة
      </button>
      <button class="btn btn--primary" onclick="addToCartCatalog(${med.id});closeModal('medicineModal');"
        ${!med.available ? 'disabled style="opacity:.5;cursor:not-allowed;"' : ''}>
        <i class="fa-solid fa-cart-shopping"></i> أضف للطلب
      </button>
      <span class="med-detail__price">${med.price} ج.م</span>
    </div>
  `;

  openModal('medicineModal');
}

function switchMedTab(btn, tabId) {
  btn.closest('.modal').querySelectorAll('.med-tab').forEach(t => t.classList.remove('active'));
  btn.closest('.modal').querySelectorAll('.med-tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(tabId)?.classList.add('active');
}

// ===== CART (catalog) =====
function addToCartCatalog(id) {
  const med = ALL_MEDICINES.find(m => m.id === id);
  if (!med || !med.available) return;
  const existing = catalogState.cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    catalogState.cart.push({ ...med, qty: 1 });
  }
  updateCartBadge();
  showToast(`🛒 تمت إضافة ${med.name} للطلب`);
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const total = catalogState.cart.reduce((sum, i) => sum + i.qty, 0);
  badge.textContent = total;
  badge.classList.toggle('visible', total > 0);
}

function openModal(id) {
  if (id === 'cartModal') renderCartModal();
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function renderCartModal() {
  const content = document.getElementById('cartContent');
  if (!content) return;
  const cart = catalogState.cart;
  if (!cart.length) {
    content.innerHTML = `
      <div style="text-align:center;padding:40px 0;color:var(--text-light);">
        <i class="fa-solid fa-cart-shopping" style="font-size:3rem;margin-bottom:12px;display:block;opacity:.3;"></i>
        <p>سلة الطلبات فارغة</p>
      </div>`;
    return;
  }
  const itemsHtml = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item__icon">${item.icon}</span>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__price">${item.price} ج.م × ${item.qty}</div>
      </div>
      <div class="cart-item__qty">
        <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
      </div>
    </div>
  `).join('');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  content.innerHTML = `
    ${itemsHtml}
    <div class="cart-total">
      <span>الإجمالي</span>
      <span>${total.toLocaleString('ar-EG')} ج.م</span>
    </div>
    <button class="btn btn--primary btn--full btn--lg" style="margin-top:20px;" onclick="checkoutCart()">
      <i class="fa-solid fa-check-circle"></i> إتمام الطلب
    </button>
  `;
}

function changeQty(id, delta) {
  const item = catalogState.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) catalogState.cart = catalogState.cart.filter(i => i.id !== id);
  updateCartBadge();
  renderCartModal();
}

function checkoutCart() {
  catalogState.cart = [];
  updateCartBadge();
  closeModal('cartModal');
  showToast('✅ تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً.');
}

// ===== SHARED HELPERS (override from script.js) =====
function toggleFavById(id) {
  showToast('❤️ تمت الإضافة إلى المفضلة');
}

function handleLogin(e) {
  e.preventDefault();
  showToast('✅ تم تسجيل الدخول بنجاح!');
  closeModal('loginModal');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function closeModalOutside(event, id) {
  if (event.target.id === id) closeModal(id);
}

function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  const btn = input?.parentElement.querySelector('.toggle-pass i');
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) btn.className = 'fa-regular fa-eye-slash';
  } else {
    input.type = 'password';
    if (btn) btn.className = 'fa-regular fa-eye';
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});
