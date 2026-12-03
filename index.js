const stores = [
  {
    id: '1', name: '店家 1・小日子食堂', category: '便當', emoji: '🍱', color: '#e6edda', sticker: '人氣首選', rating: '4.9', desc: '每天現做的家常好味道', price: 85, tags: ['人氣便當', '可客製'], decor: ['✿', '〰'], menus: {
      '周一': [
        ['招牌日式唐揚雞飯', '酥脆雞腿排、溏心蛋與季節時蔬', 110],
        ['香煎鯖魚野菜餐盒', '炙燒鯖魚配上清爽野菜', 120]
      ],
      '周三': [
        ['招牌日式唐揚雞飯', '酥脆雞腿排、溏心蛋與季節時蔬', 110],
        ['厚切豬排咖哩飯', '濃郁日式咖哩與現炸豬排', 125],
        ['蔬食豆腐菇菇飯', '香煎板豆腐與時令菇類', 95]
      ]
    }
  },
  {
    id: '2', name: '店家 2・麵麵俱到', category: '麵食', emoji: '🍜', color: '#f4e4cf', sticker: '暖心湯麵', rating: '4.8', desc: '一碗熱湯麵，補充上課能量', price: 90, tags: ['湯麵', '手作'], decor: ['〰', '✳'], menus: {
      '周二': [
        ['紅燒牛肉麵', '慢燉牛腱、白蘿蔔與手工麵', 140],
        ['香菇雞湯麵', '暖胃香菇雞湯搭配細麵', 105]
      ],
      '周四': [
        ['麻醬乾拌麵', '濃香手作麻醬與脆口小黃瓜', 85]
      ],
      '周日': [
        ['餛飩鮮肉湯麵', '每日手包鮮肉餛飩', 100]
      ]
    }
  },
  {
    id: '3', name: '店家 3・綠日子沙拉', category: '輕食', emoji: '🥗', color: '#e0ecdc', sticker: '清爽無負擔', rating: '4.9', desc: '新鮮蔬果，吃完剛好有精神', price: 95, tags: ['新鮮蔬果', '輕食'], decor: ['✳', '❋'], menus: {
      '周三': [
        ['酪梨雞胸能量碗', '舒肥雞胸、酪梨與藜麥', 135],
        ['活力水果優格杯', '季節水果、堅果與希臘優格', 80]
      ],
      '周五': [
        ['炙燒鮭魚沙拉', '炙燒鮭魚搭配當季生菜', 155],
        ['香煎豆腐溫沙拉', '香煎豆腐與烤時蔬', 115]
      ]
    }
  },
  {
    id: '4', name: '店家 4・手作飯糰研究所', category: '輕食', emoji: '🍙', color: '#f1e8d4', sticker: '快速取餐', rating: '4.7', desc: '現包現做的飽足系手作飯糰', price: 55, tags: ['手作飯糰', '方便帶著走'], decor: ['✷', '〰'], menus: {
      '周四': [
        ['明太子鮭魚飯糰', '炙燒明太子與鮭魚碎肉', 75],
        ['炙燒燒肉飯糰', '日式醬燒豬肉與海苔', 65]
      ],
      '周五': [
        ['香鬆玉子飯糰', '厚煎玉子燒與特調香鬆', 55]
      ],
      '周六': [
        ['韓式泡菜豆腐飯糰', '微辣泡菜與板豆腐', 60]
      ]
    }
  },
  {
    id: '5', name: '店家 5・午後一杯', category: '飲品', emoji: '🧋', color: '#f1e2db', sticker: '第二杯有優惠', rating: '4.8', desc: '手搖飲與甜點，午休的小確幸', price: 45, tags: ['手搖飲', '甜點'], decor: ['✿', '☼'], menus: {
      '周五': [
        ['招牌珍珠鮮奶茶', '濃郁鮮奶茶配Q彈黑糖珍珠', 65],
        ['桂花青茶', '清香桂花與甘醇青茶', 45]
      ],
      '周日': [
        ['檸檬冬瓜冰茶', '手熬冬瓜搭配新鮮檸檬', 50],
        ['小山園抹茶布丁', '濃郁抹茶與滑順布丁', 70]
      ]
    }
  },
  {
    id: '6', name: '店家 6・烤好吃飯盒', category: '便當', emoji: '🍛', color: '#f3e5d2', sticker: '本週新夥伴', rating: '4.6', desc: '炭香直火燒烤，配菜天天換', price: 90, tags: ['炭火燒烤', '份量十足'], decor: ['✷', '✳'], menus: {
      '周六': [
        ['炭烤蜜汁雞腿飯', '直火炭烤雞腿與每日配菜', 120],
        ['蔥鹽燒肉飯', '特製蔥鹽醬與炭香豬五花', 110],
        ['鹽烤鯖魚雙拼飯', '鹽烤鯖魚、唐揚雞雙拼', 135],
        ['烤時蔬菇菇飯', '季節蔬菜與香烤綜合菇', 100]
      ]
    }
  },
  {
    id: '7', name: '店家 7・義式料理', category: '輕食', emoji: '🍛', color: '#f3e5d2', sticker: '本週新夥伴', rating: '4.4', desc: '義心一義為了你', price: 90, tags: ['精心手工', '美味'], decor: ['✿', '✳'], menus: {
      '周一': [
        ['鮮蔬雞腿排義大利麵', '奶油海鮮義大利麵', 110]
      ],
      '周二': [
        ['羅勒海鮮義大利麵', '青醬海鮮義大利麵', 130],
        ['燻雞起司捲', '火腿蛋三明治', 70]
      ],
      '周日': [
        ['烤時蔬菇菇飯', '季節蔬菜與香烤綜合菇', 100]
      ]
    }
  }
];

isBeforeWeeklyCutoff(placedAt)
const PICKUP_LOCATIONS = ['到店', '管院', '教研大樓', '工程二館'];
const WEEK_DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const money = n => `$${n.toLocaleString('zh-TW')}`;
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const findStore = id => stores.find(store => store.id === id);
const getDayMenu = (store, day) => store?.menus?.[day] || [];

function getAvailableDaysForItem(store, itemName) {
  if (!store?.menus) return [];
  return Object.keys(store.menus)
    .filter(day => store.menus[day].some(item => item[0] === itemName))
    .sort((a, b) => WEEK_DAYS.indexOf(a) - WEEK_DAYS.indexOf(b));
}

let cart = loadCart();
let currentStore = null;
let toastTimer;
let selectedOrderDay = '周一';
let feedbackOrigin = 'checkout';
const supabaseConfig = window.YIDING_CONFIG || {};
const supabaseReady = Boolean(supabaseConfig.supabaseUrl && supabaseConfig.supabasePublishableKey && window.supabase?.createClient);
const db = supabaseReady ? window.supabase.createClient(supabaseConfig.supabaseUrl, supabaseConfig.supabasePublishableKey) : null;
let currentUser = null;
let cloudOrders = null;
let cloudFeedback = null;
let cloudAiRecommendations = null;
const DAY_MAP_EN_TO_ZH = { Mon: '周一', Tue: '周二', Wed: '周三', Thu: '周四', Fri: '周五', Sat: '周六', Sun: '周日' };

async function fetchAiRecommendations() {
  if (!db || !currentUser) {
    cloudAiRecommendations = null;
    return;
  }
  try {
    const { data, error } = await db.functions.invoke('generate-recommendations');
    if (error) throw error;
    if (Array.isArray(data?.recommendations) && data.recommendations.length > 0) {
      cloudAiRecommendations = data.recommendations;
    }
  } catch (err) {
    console.error('AI 推薦取得失敗，將使用本地規則備援:', err);
    cloudAiRecommendations = null;
  }
}

async function refreshCloudData() {
  if (!db || !currentUser) return;
  const [ordersResult, feedbackResult] = await Promise.all([
    db.from('orders').select('id,placed_at,total_amount,items').order('placed_at', { ascending: false }).limit(50),
    db.from('weekly_feedback').select('target_week_id,status,store_id,store_name,target_day,item_name,note,created_at').order('created_at', { ascending: false }).limit(30)
  ]);
  if (ordersResult.error) throw ordersResult.error;
  if (feedbackResult.error) throw feedbackResult.error;
  cloudOrders = (ordersResult.data || []).map(row => ({
    id: row.id.slice(0, 8),
    fullId: row.id,
    placedAt: row.placed_at,
    items: row.items,
    totalAmount: row.total_amount,
    isSample: false
  })); cloudFeedback = (feedbackResult.data || []).map(row => ({ targetWeekId: row.target_week_id, status: row.status, storeId: row.store_id, storeName: row.store_name, day: row.target_day, itemName: row.item_name, note: row.note }));
}

function updateAccountDisplay() {
  const label = currentUser ? currentUser.email : (supabaseReady ? '尚未登入' : '展示帳號・陳同學');
  $('.profile-account b').textContent = label;
  $('.demo-pill').textContent = currentUser ? '雲端帳號' : (supabaseReady ? '登入以同步' : '展示模式');
  $('#profile-history-note').textContent = currentUser ? '訂單與意願已同步至你的帳號' : '登入後可跨裝置同步資料';
  $('#sign-out').hidden = !currentUser;
}

function showAuth() { $('#auth-message').textContent = ''; $('#auth-dialog').showModal(); }

async function authenticate(mode) {
  if (!db) return showToast('Supabase 尚未設定，請先完成 Vercel 環境變數。');
  const email = $('#auth-email').value.trim();
  const password = $('#auth-password').value;
  $('#auth-message').textContent = '處理中…';
  const result = mode === 'signup' ? await db.auth.signUp({ email, password }) : await db.auth.signInWithPassword({ email, password });
  if (result.error) { $('#auth-message').textContent = result.error.message; return; }
  if (mode === 'signup' && !result.data.session) {
    $('#auth-message').textContent = '帳號已建立，請到信箱點擊驗證連結，再回來登入。';
    return;
  }
  currentUser = result.data.user;
  $('#auth-dialog').close();
  try { await refreshCloudData(); } catch (error) { console.error(error); showToast('帳號已登入，但資料讀取失敗，請確認已執行 Supabase SQL。'); }
  updateAccountDisplay(); renderProfile(); showToast('登入成功，個人資料已同步。');
}

function sampleOrders() {
  const daysAgo = count => new Date(Date.now() - count * 86400000).toISOString();
  return [
    { id: 'DEMO-1038', placedAt: daysAgo(1), isSample: true, items: [{ storeId: '1', storeName: '店家 1・小日子食堂', day: '周一', itemName: '招牌日式唐揚雞飯', qty: 1, unitPrice: 110, subtotal: 110 }] },
    { id: 'DEMO-1026', placedAt: daysAgo(3), isSample: true, items: [{ storeId: '3', storeName: '店家 3・綠日子沙拉', day: '周五', itemName: '炙燒鮭魚沙拉', qty: 1, unitPrice: 155, subtotal: 155 }, { storeId: '5', storeName: '店家 5・午後一杯', day: '周五', itemName: '桂花青茶', qty: 1, unitPrice: 45, subtotal: 45 }] },
    { id: 'DEMO-1012', placedAt: daysAgo(5), isSample: true, items: [{ storeId: '1', storeName: '店家 1・小日子食堂', day: '周三', itemName: '招牌日式唐揚雞飯', qty: 1, unitPrice: 110, subtotal: 110 }, { storeId: '2', storeName: '店家 2・麵麵俱到', day: '周二', itemName: '紅燒牛肉麵', qty: 1, unitPrice: 140, subtotal: 140 }] }
  ];
}

function loadOrders() {
  if (currentUser) return cloudOrders || [];
  if (supabaseReady) return [];
  try {
    const orders = JSON.parse(localStorage.getItem('yi-ding-orders') || '[]');
    return Array.isArray(orders) ? orders : [];
  } catch { return []; }
}

function loadFeedback() {
  if (currentUser) return cloudFeedback || [];
  if (supabaseReady) return [];
  try {
    const records = JSON.parse(localStorage.getItem('yi-ding-feedback') || '[]');
    return Array.isArray(records) ? records : [];
  } catch { return []; }
}

function nextWeekId() {
  const monday = new Date();
  const daysUntilNextMonday = ((8 - monday.getDay()) % 7) || 7;
  monday.setDate(monday.getDate() + daysUntilNextMonday);
  return `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`;
}

function seedShowcaseOrders() {
  if (supabaseReady) return;
  if (localStorage.getItem('yi-ding-showcase-seeded')) return;
  if (!localStorage.getItem('yi-ding-orders')) localStorage.setItem('yi-ding-orders', JSON.stringify(sampleOrders()));
  localStorage.setItem('yi-ding-showcase-seeded', 'true');
}

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem('yi-ding-cart') || '[]');
    // 自動過濾掉舊結構殘留的無效購物車資料
    return Array.isArray(raw) ? raw.filter(r => r && r.storeId && r.itemName && typeof r.price === 'number' && r.day) : [];
  } catch {
    return [];
  }
}

function persist() {
  try { localStorage.setItem('yi-ding-cart', JSON.stringify(cart)); } catch { }
}

function renderStores() {
  const term = $('#search-stores').value.trim().toLowerCase();
  const category = $('#category-filter').value;
  const chosenDay = $('#category-chips .selected')?.dataset.kind || '全部';

  const filtered = stores.filter(store => {
    const storeDays = Object.keys(store.menus || {});
    const allDishNames = Object.values(store.menus || {}).flat().map(item => item[0]);
    const searchable = [store.name, store.desc, ...storeDays, ...allDishNames].join(' ').toLowerCase();

    const matchTerm = !term || searchable.includes(term);
    const matchCategory = category === '全部' || store.category === category;
    const matchDay = chosenDay === '全部' || storeDays.includes(chosenDay);
    return matchTerm && matchCategory && matchDay;
  });

  $('#store-grid').innerHTML = filtered.map(store => `<article class="store-card" data-store="${store.id}" tabindex="0" role="button" aria-label="打開${escapeHtml(store.name)}菜單">
    <div class="store-visual" style="background:${store.color}"><span class="visual-sticker">${escapeHtml(store.sticker)}</span><span class="visual-illustration a">${store.decor[0]}</span><span class="store-emoji">${store.emoji}</span><span class="visual-illustration b">${store.decor[1]}</span></div>
    <div class="store-info"><div class="store-topline"><span class="store-name">${escapeHtml(store.name)}</span><span class="store-rating"><span>★</span>${store.rating}</span></div><p class="store-desc">${escapeHtml(store.desc)}</p><div class="store-bottom"><div class="store-tags">${store.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}</div><span class="store-price">$<b>${store.price}</b> 起</span><span class="open-store">看菜單 ↗</span></div></div>
  </article>`).join('');

  $('#empty-search').classList.toggle('hidden', filtered.length > 0);
  $$('.store-card').forEach(card => {
    card.addEventListener('click', () => openMenu(card.dataset.store));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu(card.dataset.store);
      }
    });
  });
}

function openMenu(id, preferredDay = null) {
  currentStore = findStore(id);
  if (!currentStore) return;

  const storeDays = Object.keys(currentStore.menus || {}).sort(
    (a, b) => WEEK_DAYS.indexOf(a) - WEEK_DAYS.indexOf(b)
  );
  const filterDay = $('#category-chips .selected')?.dataset.kind || '全部';

  selectedOrderDay = preferredDay && storeDays.includes(preferredDay)
    ? preferredDay
    : (filterDay !== '全部' && storeDays.includes(filterDay) ? filterDay : storeDays[0]);

  $('#menu-title').textContent = currentStore.name;
  $('#menu-description').textContent = currentStore.desc;
  if ($('#menu-emoji')) $('#menu-emoji').textContent = currentStore.emoji;
  if ($('#menu-cover')) $('#menu-cover').style.setProperty('--cover', currentStore.color);

  const renderMenuItemsForDay = (day) => {
    selectedOrderDay = day;
    if ($('#menu-tag')) $('#menu-tag').textContent = `${day}限定菜單`;

    const dayMenu = getDayMenu(currentStore, day);
    $('#menu-list').innerHTML = dayMenu.map((item, i) => `
      <article class="menu-item">
        <div>
          <h3>${escapeHtml(item[0])}</h3>
          <p>${escapeHtml(item[1])}</p>
        </div>
        <div class="menu-item-price">${money(item[2])}</div>
        <button type="button" class="add-item" data-index="${i}">＋ 加入 (${day})</button>
      </article>
    `).join('');

    $$('.add-item', $('#menu-list')).forEach(btn => {
      btn.addEventListener('click', () => {
        const item = dayMenu[Number(btn.dataset.index)];
        addToCart(currentStore.id, item[0], item[2], selectedOrderDay);
      });
    });
  };

  const daySelector = $('#menu-day-selector');
  if (daySelector) {
    daySelector.innerHTML = storeDays.map(day => `
      <button type="button" class="chip ${day === selectedOrderDay ? 'selected' : ''}" data-day="${day}">
        ${day}
      </button>
    `).join('');

    $$('[data-day]', daySelector).forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-day]', daySelector).forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        renderMenuItemsForDay(btn.dataset.day);
      });
    });
  }

  renderMenuItemsForDay(selectedOrderDay);
  $('#menu-dialog').showModal();
}

function addToCart(storeId, itemName, price, day) {
  const existing = cart.find(row => row.storeId === storeId && row.itemName === itemName && row.day === day);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ storeId, itemName, price, day, qty: 1, pickupLocation: '管院' });
  }
  persist();
  renderCart();
  showToast(`已加入 ${day}・${itemName}`);
}

function changeQty(storeId, itemName, day, delta) {
  const row = cart.find(item => item.storeId === storeId && item.itemName === itemName && item.day === day);
  if (!row) return;
  row.qty += delta;
  if (row.qty <= 0) {
    removeItem(storeId, itemName, day);
    return;
  }
  persist();
  renderCart();
}

function removeItem(storeId, itemName, day) {
  cart = cart.filter(item => !(item.storeId === storeId && item.itemName === itemName && item.day === day));
  persist();
  renderCart();
  showToast('已刪除這項餐點');
}

function changeCartDay(storeId, itemName, oldDay, newDay) {
  if (oldDay === newDay) return;
  const sourceIndex = cart.findIndex(r => r.storeId === storeId && r.itemName === itemName && r.day === oldDay);
  if (sourceIndex === -1) return;

  const sourceRow = cart[sourceIndex];
  const store = findStore(storeId);
  const targetMenuItem = getDayMenu(store, newDay).find(m => m[0] === itemName);
  const updatedPrice = targetMenuItem ? targetMenuItem[2] : sourceRow.price;

  const targetRow = cart.find(r => r.storeId === storeId && r.itemName === itemName && r.day === newDay);
  if (targetRow) {
    targetRow.qty += sourceRow.qty;
    cart.splice(sourceIndex, 1);
  } else {
    sourceRow.day = newDay;
    sourceRow.price = updatedPrice;
  }

  persist();
  renderCart();
  showToast(`已將「${itemName}」調整至 ${newDay}`);
}

function renderCart() {
  const totalQty = cart.reduce((sum, row) => sum + row.qty, 0);
  const totalAmount = cart.reduce((sum, row) => sum + row.price * row.qty, 0);

  $('#cart-count').textContent = totalQty;
  if ($('#panel-count')) $('#panel-count').textContent = totalQty ? `・${totalQty} 項` : '';
  $('#cart-total').textContent = money(totalAmount);
  if ($('#cart-empty')) $('#cart-empty').classList.toggle('hidden', cart.length > 0);
  if ($('#cart-footer')) $('#cart-footer').classList.toggle('hidden', cart.length === 0);

  if (!cart.length) {
    $('#cart-items').innerHTML = '';
    return;
  }

  const sortedCart = [...cart].sort((a, b) => WEEK_DAYS.indexOf(a.day) - WEEK_DAYS.indexOf(b.day));

  $('#cart-items').innerHTML = sortedCart.map(row => {
    const store = findStore(row.storeId);
    const availableDays = getAvailableDaysForItem(store, row.itemName);

    const dayControlHtml = availableDays.length > 1
      ? `<select class="cart-day-select" data-store="${row.storeId}" data-name="${escapeHtml(row.itemName)}" data-old-day="${row.day}" aria-label="調整預訂星期">
          ${availableDays.map(d => `<option value="${d}" ${d === row.day ? 'selected' : ''}>${d}</option>`).join('')}
         </select>`
      : `<span class="cart-day-badge">[${row.day}限定]</span>`;

    const locationSelectHtml = `
      <select class="cart-location-select" data-store="${row.storeId}" data-name="${escapeHtml(row.itemName)}" data-day="${row.day}" aria-label="選擇取餐地點" style="margin-top:4px; font-size:12px;">
        ${PICKUP_LOCATIONS.map(loc => `<option value="${loc}" ${(row.pickupLocation || '管院') === loc ? 'selected' : ''}>取餐：${loc}</option>`).join('')}
      </select>
    `;

    return `
      <article class="cart-row">
        <div>
          <div class="cart-row-name">${dayControlHtml} ${escapeHtml(row.itemName)}</div>
          <div class="cart-row-detail">${escapeHtml(store.name)} · ${money(row.price)} × ${row.qty}</div>
          <div>${locationSelectHtml}</div>
          <div class="cart-row-actions">
            <div class="qty-control">
              <button type="button" data-qty="-1" data-store="${row.storeId}" data-name="${escapeHtml(row.itemName)}" data-day="${row.day}">−</button>
              <span>${row.qty}</span>
              <button type="button" data-qty="1" data-store="${row.storeId}" data-name="${escapeHtml(row.itemName)}" data-day="${row.day}">＋</button>
            </div>
            <button type="button" class="remove-item" data-remove="${row.storeId}" data-name="${escapeHtml(row.itemName)}" data-day="${row.day}">刪除</button>
          </div>
        </div>
        <div class="cart-row-price">${money(row.price * row.qty)}</div>
      </article>
    `;
  }).join('');

  $$('.cart-day-select').forEach(sel => {
    sel.addEventListener('change', () => {
      changeCartDay(sel.dataset.store, sel.dataset.name, sel.dataset.oldDay, sel.value);
    });
  });
  $$('.cart-location-select').forEach(sel => {
    sel.addEventListener('change', () => {
      const target = cart.find(r => r.storeId === sel.dataset.store && r.itemName === sel.dataset.name && r.day === sel.dataset.day);
      if (target) {
        target.pickupLocation = sel.value;
        persist();
        showToast(`取餐地點已設為「${sel.value}」`);
      }
    });
  });
  $$('[data-qty]').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.store, btn.dataset.name, btn.dataset.day, Number(btn.dataset.qty)));
  });
  $$('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => removeItem(btn.dataset.store, btn.dataset.name, btn.dataset.day));
  });
}

function showCart() {
  $('#cart-panel').classList.remove('hidden');
  $('#cart-panel').setAttribute('aria-hidden', 'false');
  $('#overlay').classList.remove('hidden');
  requestAnimationFrame(() => {
    $('#overlay').classList.add('visible');
    $('#cart-panel').classList.add('visible');
  });
  document.body.style.overflow = 'hidden';
}

function hideCart() {
  $('#overlay').classList.remove('visible');
  $('#cart-panel').classList.remove('visible');
  $('#cart-panel').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(() => {
    $('#overlay').classList.add('hidden');
    $('#cart-panel').classList.add('hidden');
  }, 220);
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
}

function buildWeeklyRecommendations() {
  // 若已取得雲端 Gemini AI 推薦，優先轉換並顯示
  if (currentUser && Array.isArray(cloudAiRecommendations) && cloudAiRecommendations.length > 0) {
    const aiMapped = cloudAiRecommendations.map(rec => {
      const zhDay = DAY_MAP_EN_TO_ZH[rec.day_of_week] || rec.day_of_week;
      const storeId = String(rec.menu_item_id || '').split('-')[0];
      const store = findStore(storeId);
      if (!store) return null;
      const dayMenu = getDayMenu(store, zhDay);
      // 透過資料庫匯入時的 ID 對應規則尋找餐點，若找不到則取該日第一道
      const item = dayMenu[0];
      if (!item) return null;
      return { day: zhDay, store, item, reason: rec.reason || 'AI 依據你的歷史偏好推薦' };
    }).filter(Boolean);

    if (aiMapped.length > 0) return aiMapped;
  }

  // 備援機制：未登入或 AI 尚未回傳時，維持原本的規則加權排序
  const orders = loadOrders();
  const itemCounts = new Map();
  const storeCounts = new Map();
  const dayCounts = new Map();
  orders.forEach(order => (order.items || []).forEach(item => {
    const itemKey = `${item.storeId}:${item.itemName}`;
    itemCounts.set(itemKey, (itemCounts.get(itemKey) || 0) + (item.qty || 1));
    storeCounts.set(item.storeId, (storeCounts.get(item.storeId) || 0) + (item.qty || 1));
    dayCounts.set(item.day, (dayCounts.get(item.day) || 0) + (item.qty || 1));
  }));

  const usedItems = new Set();
  return WEEK_DAYS.map(day => {
    const candidates = stores.flatMap(store => getDayMenu(store, day).map(item => {
      const itemKey = `${store.id}:${item[0]}`;
      const ordered = itemCounts.get(itemKey) || 0;
      const storeAffinity = storeCounts.get(store.id) || 0;
      const dayAffinity = dayCounts.get(day) || 0;
      const popularity = Number(store.rating || 0);
      return { store, item, itemKey, score: ordered * 8 + storeAffinity * 2 + dayAffinity + popularity };
    })).filter(candidate => !usedItems.has(candidate.itemKey))
      .sort((a, b) => b.score - a.score);
    const chosen = candidates[0];
    if (!chosen) return null;
    usedItems.add(chosen.itemKey);
    const orderedCount = itemCounts.get(chosen.itemKey) || 0;
    const storeCount = storeCounts.get(chosen.store.id) || 0;
    const reason = orderedCount ? '你之前點過，這週剛好有供應' : storeCount ? `你常選${chosen.store.category}，試試這道新口味` : '本週人氣店家・供應日限定';
    return { day, store: chosen.store, item: chosen.item, reason };
  }).filter(Boolean);
}
// 判斷是否仍在下單後的第一個「週一 23:59:59」之前
function isBeforeWeeklyCutoff(placedAt) {
  const placed = new Date(placedAt);
  const day = placed.getDay(); // 0=日, 1=一, ..., 6=六
  const daysUntilMonday = day === 1 ? 7 : (8 - day) % 7;
  const cutoff = new Date(placed);
  cutoff.setDate(placed.getDate() + daysUntilMonday);
  cutoff.setHours(23, 59, 59, 999);
  return new Date() <= cutoff;
}

async function updateCloudOrder(order, itemIndex, newQty, newLocation) {
  if (!db || !currentUser || !order.fullId) return;
  const updatedItems = order.items.map((item, idx) => {
    if (idx !== itemIndex) return item;
    const qty = newQty !== null ? newQty : item.qty;
    const pickupLocation = newLocation !== null ? newLocation : (item.pickupLocation || '管院');
    return { ...item, qty, pickupLocation, subtotal: item.unitPrice * qty };
  }).filter(item => item.qty > 0);

  if (updatedItems.length === 0) {
    const { error } = await db.from('orders').delete().eq('id', order.fullId);
    if (error) return showToast(`取消訂單失敗：${error.message}`);
    showToast('該筆訂單品項已全數取消');
  } else {
    const newTotal = updatedItems.reduce((sum, i) => sum + i.subtotal, 0);
    const { error } = await db.from('orders').update({ items: updatedItems, total_amount: newTotal }).eq('id', order.fullId);
    if (error) return showToast(`更新訂單失敗：${error.message}`);
    showToast('訂單已更新並同步至雲端');
  }
  await refreshCloudData();
  renderProfile();
}

function renderProfile() {
  const orders = loadOrders().sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
  const recommendations = buildWeeklyRecommendations();
  $('#profile-order-count').textContent = String(orders.length);
  $('#orders-history-count').textContent = `${orders.length} 筆`;
  $('#profile-history-note').textContent = `依照 ${orders.length} 筆展示訂單整理`;
  $('#recommendation-caption').textContent = `參考最近 ${orders.length} 筆訂購紀錄與本週供應菜單，為你排出一週提案。`;
  const feedback = loadFeedback().find(entry => entry.targetWeekId === nextWeekId());
  $('#open-feedback-from-profile').textContent = feedback?.status === 'submitted' ? '修改下週餐點意願　↗' : '填寫餐點意願　↗';

  $('#recommendation-list').innerHTML = recommendations.map(rec => `
    <article class="recommendation-row">
      <span class="recommendation-day">${rec.day}</span>
      <span class="recommendation-food">${rec.store.emoji}</span>
      <div class="recommendation-detail"><b>${escapeHtml(rec.item[0])}</b><small>${escapeHtml(rec.store.name)} · ${escapeHtml(rec.reason)}</small></div>
      <span class="recommendation-price">${money(rec.item[2])}</span>
      <button class="recommendation-open" type="button" data-recommend-store="${rec.store.id}" data-recommend-day="${rec.day}">看菜單</button>
    </article>`).join('') || '<div class="profile-empty">本週菜單準備中，稍後再來看看。</div>';

  $('#order-history-list').innerHTML = orders.map((order, orderIdx) => {
    const total = (order.items || []).reduce((sum, item) => sum + (item.subtotal || item.unitPrice * item.qty || 0), 0);
    const date = new Date(order.placedAt).toLocaleDateString('zh-TW', { month: 'numeric', day: 'numeric' });
    const editable = currentUser && !order.isSample && isBeforeWeeklyCutoff(order.placedAt);

    const itemsHtml = (order.items || []).map((item, itemIdx) => {
      const loc = item.pickupLocation || '管院';
      if (!editable) {
        return `<div>[${item.day || '周一'}] ${escapeHtml(item.itemName)} × ${item.qty}（取餐：${escapeHtml(loc)}）</div>`;
      }
      return `
      <div class="history-item-edit" style="display:flex; justify-content:space-between; align-items:center; margin:6px 0; gap:8px;">
        <span>[${item.day || '周一'}] ${escapeHtml(item.itemName)}</span>
        <div style="display:flex; align-items:center; gap:6px;">
          <select data-order-loc="${orderIdx}" data-item-idx="${itemIdx}">
            ${PICKUP_LOCATIONS.map(l => `<option value="${l}" ${l === loc ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
          <button type="button" data-order-qty="-1" data-order-idx="${orderIdx}" data-item-idx="${itemIdx}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-order-qty="1" data-order-idx="${orderIdx}" data-item-idx="${itemIdx}">＋</button>
        </div>
      </div>
    `;
    }).join('');

    return `
    <article class="history-card">
      <div class="history-card-top"><b>${date} 午餐</b><span>${money(total)}</span></div>
      <div>${itemsHtml}</div>
      <div class="history-card-meta">
        <span>訂單 ${escapeHtml(order.id)}</span>
        ${order.isSample ? '<span class="sample-order-tag">展示範例</span>' : (editable ? '<span class="real-order-tag">週一截單前可修改</span>' : '<span class="sample-order-tag">已截單鎖定</span>')}
      </div>
    </article>
  `;
  }).join('') || '<div class="profile-empty">還沒有訂單，先到店家挑選今天的午餐吧。</div>';

  // 綁定歷史訂單數量加減與取餐地點修改事件
  $$('[data-order-qty]').forEach(btn => {
    btn.addEventListener('click', () => {
      const order = orders[Number(btn.dataset.orderIdx)];
      const itemIdx = Number(btn.dataset.itemIdx);
      const newQty = order.items[itemIdx].qty + Number(btn.dataset.orderQty);
      updateCloudOrder(order, itemIdx, newQty, null);
    });
  });
  $$('[data-order-loc]').forEach(sel => {
    sel.addEventListener('change', () => {
      const order = orders[Number(sel.dataset.orderIdx)];
      const itemIdx = Number(sel.dataset.itemIdx);
      updateCloudOrder(order, itemIdx, null, sel.value);
    });
  });

  $$('[data-recommend-store]').forEach(button => button.addEventListener('click', () => {
    $('#profile-dialog').close();
    openMenu(button.dataset.recommendStore, button.dataset.recommendDay);
  }));
}

function openFeedback(origin = 'checkout') {
  feedbackOrigin = origin;
  const existing = loadFeedback().find(entry => entry.targetWeekId === nextWeekId());
  const options = stores.flatMap(store => Object.entries(store.menus || {}).flatMap(([day, menu]) => menu.map((item, index) => ({ store, day, item, index }))))
    .sort((a, b) => WEEK_DAYS.indexOf(a.day) - WEEK_DAYS.indexOf(b.day));
  $('#feedback-pick').innerHTML = '<option value="">先選一間店和一道餐點</option>' + options.map(option => {
    const value = `${option.store.id}|${option.day}|${option.index}`;
    const selected = existing?.storeId === option.store.id && existing?.day === option.day && existing?.itemIndex === option.index ? 'selected' : '';
    return `<option value="${value}" ${selected}>${option.day}・${escapeHtml(option.store.name)}・${escapeHtml(option.item[0])}</option>`;
  }).join('');
  $('#feedback-note').value = existing?.note || '';
  $('#feedback-char-count').textContent = `${$('#feedback-note').value.length} / 120`;
  if (origin === 'profile') $('#profile-dialog').close();
  $('#feedback-dialog').showModal();
}

async function finishFeedback(status) {
  const selected = status === 'submitted' ? $('#feedback-pick').value : '';
  const note = status === 'submitted' ? $('#feedback-note').value.trim() : '';
  if (status === 'submitted' && !selected && !note) {
    showToast('先選一道餐點或寫下想法，也可以按右上角跳過。');
    return;
  }
  const [storeId, day, rawIndex] = selected ? selected.split('|') : [];
  const store = storeId ? findStore(storeId) : null;
  const chosen = store ? getDayMenu(store, day)[Number(rawIndex)] : null;
  const record = {
    targetWeekId: nextWeekId(),
    status,
    storeId: store?.id || null,
    storeName: store?.name || null,
    day: day || null,
    itemIndex: rawIndex === undefined ? null : Number(rawIndex),
    itemName: chosen?.[0] || null,
    note,
    createdAt: new Date().toISOString()
  };
  if (currentUser && db) {
    const { error } = await db.from('weekly_feedback').upsert({
      user_id: currentUser.id, target_week_id: record.targetWeekId, status: record.status,
      store_id: record.storeId, store_name: record.storeName, target_day: record.day,
      item_name: record.itemName, note: record.note
    }, { onConflict: 'user_id,target_week_id' });
    if (error) { showToast(`儲存意願失敗：${error.message}`); return; }
    try { await refreshCloudData(); } catch (error) { console.error(error); }
  } else {
    const records = loadFeedback();
    const existingIndex = records.findIndex(entry => entry.targetWeekId === record.targetWeekId);
    if (existingIndex >= 0) records[existingIndex] = record;
    else records.unshift(record);
    localStorage.setItem('yi-ding-feedback', JSON.stringify(records));
  }
  $('#feedback-dialog').close();
  if (feedbackOrigin === 'checkout') $('#checkout-dialog').showModal();
  else { renderProfile(); $('#profile-dialog').showModal(); }
  showToast(status === 'submitted' ? '餐點意願已記下，謝謝你！' : '已跳過問卷，你可以稍後再補填。');
}

async function checkout() {
  if (!cart.length) {
    showToast('先挑幾樣喜歡的餐點吧！');
    return;
  }
  if (supabaseReady && !currentUser) { showAuth(); $('#auth-message').textContent = '登入後才能送出雲端訂單。'; return; }

  const orderId = `YD${Date.now().toString().slice(-7)}`;
  const placedAt = new Date().toISOString();

  const sortedSnapshot = [...cart]
    .sort((a, b) => WEEK_DAYS.indexOf(a.day) - WEEK_DAYS.indexOf(b.day))
    .map(row => {
      const store = findStore(row.storeId);
      return {
        ...row,
        pickupLocation: row.pickupLocation || '管院',
        storeName: store.name,
        unitPrice: row.price,
        subtotal: row.price * row.qty
      };
    });

  // 派發至商家端資料結構（依「商家 + 星期」分單，存入 yi-ding-merchant-orders）
  const merchantDispatchMap = {};
  sortedSnapshot.forEach(entry => {
    const key = `${entry.storeId}_${entry.day}`;
    if (!merchantDispatchMap[key]) {
      merchantDispatchMap[key] = {
        merchantOrderId: `${orderId}-${entry.storeId}-${entry.day}`,
        parentOrderId: orderId,
        storeId: entry.storeId,
        storeName: entry.storeName,
        targetDay: entry.day,
        status: 'pending',
        placedAt,
        items: [],
        totalAmount: 0
      };
    }
    merchantDispatchMap[key].items.push({
      itemName: entry.itemName,
      unitPrice: entry.unitPrice,
      qty: entry.qty,
      subtotal: entry.subtotal
    });
    merchantDispatchMap[key].totalAmount += entry.subtotal;
  });

  try {
    const merchantOrders = JSON.parse(localStorage.getItem('yi-ding-merchant-orders') || '[]');
    merchantOrders.unshift(...Object.values(merchantDispatchMap));
    localStorage.setItem('yi-ding-merchant-orders', JSON.stringify(merchantOrders));

    const userOrders = JSON.parse(localStorage.getItem('yi-ding-orders') || '[]');
    userOrders.unshift({ id: orderId, placedAt, items: sortedSnapshot, isSample: false });
    localStorage.setItem('yi-ding-orders', JSON.stringify(userOrders));
  } catch (e) {
    console.error('儲存訂單失敗:', e);
  }

  const totalMoney = sortedSnapshot.reduce((sum, item) => sum + item.subtotal, 0);
  if (currentUser && db) {
    const { data, error } = await db.from('orders').insert({
      user_id: currentUser.id, total_amount: totalMoney, items: sortedSnapshot
    }).select('id,placed_at').single();
    if (error) { showToast(`訂單送出失敗：${error.message}`); return; }
    if (!data?.id) { showToast('訂單未能確認，請稍後查看訂單紀錄。'); return; }
    try { await refreshCloudData(); } catch (refreshError) { console.error(refreshError); }
    $('#order-summary').innerHTML = sortedSnapshot.map(item => `<div class="summary-group"><span>[${item.day}] ${escapeHtml(item.storeName)} ・ ${escapeHtml(item.itemName)} × ${item.qty}</span><strong>${money(item.subtotal)}</strong></div>`).join('');
    $('#success-total').textContent = money(totalMoney);
    cart = []; persist(); renderCart(); renderProfile(); hideCart();
    if (loadFeedback().some(entry => entry.targetWeekId === nextWeekId())) $('#checkout-dialog').showModal();
    else openFeedback('checkout');
    return;
  }
  $('#order-summary').innerHTML = sortedSnapshot.map(item => `
    <div class="summary-group">
      <span>[${item.day}] ${escapeHtml(item.storeName)} ・ ${escapeHtml(item.itemName)} × ${item.qty}</span>
      <strong>${money(item.subtotal)}</strong>
    </div>
  `).join('');
  $('#success-total').textContent = money(totalMoney);

  cart = [];
  persist();
  renderCart();
  renderProfile();
  hideCart();
  const hasResponded = loadFeedback().some(entry => entry.targetWeekId === nextWeekId());
  if (hasResponded) $('#checkout-dialog').showModal();
  else openFeedback('checkout');
}

seedShowcaseOrders();
$('#store-total').textContent = String(stores.length).padStart(2, '0');
renderStores();
renderCart();
renderProfile();

$('#search-stores').addEventListener('input', renderStores);
$('#category-filter').addEventListener('change', renderStores);
$$('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.chip').forEach(item => item.classList.remove('selected'));
    chip.classList.add('selected');
    renderStores();
  });
});
$('#open-cart').addEventListener('click', showCart);
$('#open-profile').addEventListener('click', async () => {
  if (supabaseReady && !currentUser) {
    showAuth();
  } else {
    showToast('正在透過 AI 分析你的點餐偏好...');
    try {
      await Promise.all([refreshCloudData(), fetchAiRecommendations()]);
    } catch (error) {
      console.error(error);
      showToast('讀取雲端資料失敗，請確認 Supabase 設定。');
    }
    renderProfile();
    $('#profile-dialog').showModal();
  }
});
$('#auth-close').addEventListener('click', () => $('#auth-dialog').close());
$('#auth-sign-in').addEventListener('click', () => authenticate('signin'));
$('#auth-sign-up').addEventListener('click', () => authenticate('signup'));
$('#sign-out').addEventListener('click', async () => {
  const { error } = await db?.auth.signOut() || {};
  if (error) { showToast(`登出失敗：${error.message}`); return; }
  currentUser = null; cloudOrders = null; cloudFeedback = null;
  updateAccountDisplay(); renderProfile(); showToast('已登出。');
});
$('#overlay').addEventListener('click', hideCart);
$$('[data-close]').forEach(button => button.addEventListener('click', hideCart));
$$('[data-menu-close]').forEach(button => button.addEventListener('click', () => $('#menu-dialog').close()));
$$('[data-profile-close]').forEach(button => button.addEventListener('click', () => $('#profile-dialog').close()));
$$('[data-profile-tab]').forEach(button => button.addEventListener('click', () => {
  $$('.profile-tab').forEach(tab => { tab.classList.toggle('active', tab === button); tab.setAttribute('aria-selected', tab === button ? 'true' : 'false'); });
  $('#recommendation-view').classList.toggle('hidden', button.dataset.profileTab !== 'recommendations');
  $('#orders-view').classList.toggle('hidden', button.dataset.profileTab !== 'orders');
}));
$('#open-feedback-from-profile').addEventListener('click', () => openFeedback('profile'));
$('#skip-feedback').addEventListener('click', () => finishFeedback('skipped'));
$('#submit-feedback').addEventListener('click', () => finishFeedback('submitted'));
$('#feedback-note').addEventListener('input', () => { $('#feedback-char-count').textContent = `${$('#feedback-note').value.length} / 120`; });
const batchLocationSelect = $('#batch-pickup-location');
if (batchLocationSelect) {
  batchLocationSelect.addEventListener('change', () => {
    const chosenLoc = batchLocationSelect.value;
    if (!chosenLoc || !cart.length) return;

    cart.forEach(row => {
      row.pickupLocation = chosenLoc;
    });
    persist();
    renderCart();
    batchLocationSelect.value = ''; // 重置選單提示文字，方便下次再次操作
    showToast(`已將購物車內所有餐點設為「${chosenLoc}」取餐`);
  });
}
$('#clear-cart').addEventListener('click', () => {
  if (!cart.length) return;
  cart = [];
  persist();
  renderCart();
  showToast('購物車已清空');
});
$('#checkout').addEventListener('click', checkout);
$$('[data-checkout-close]').forEach(button => button.addEventListener('click', () => $('#checkout-dialog').close()));
$('#menu-dialog').addEventListener('click', event => { if (event.target === $('#menu-dialog')) $('#menu-dialog').close(); });
$('#profile-dialog').addEventListener('click', event => { if (event.target === $('#profile-dialog')) $('#profile-dialog').close(); });
$('#feedback-dialog').addEventListener('click', event => { if (event.target === $('#feedback-dialog')) finishFeedback('skipped'); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('#cart-panel').classList.contains('hidden')) hideCart(); });

if (db) {
  db.auth.getSession().then(async ({ data, error }) => {
    if (error) console.error(error);
    currentUser = data?.session?.user || null;
    if (currentUser) { try { await refreshCloudData(); } catch (loadError) { console.error(loadError); } }
    updateAccountDisplay(); renderProfile();
  });
  db.auth.onAuthStateChange((_event, session) => {
    currentUser = session?.user || null;
    if (!currentUser) { cloudOrders = null; cloudFeedback = null; }
    else setTimeout(() => refreshCloudData().then(() => { updateAccountDisplay(); renderProfile(); }).catch(console.error), 0);
    updateAccountDisplay();
  });
} else {
  updateAccountDisplay();
}
