/**
 * 妮芙露台灣 行動訂購單 App (PWA) 核心程式
 * - 146 項 2026 簡冊（7月-12月）商品搜尋、分類、規格選擇 Bottom Sheet
 * - 尺寸／顏色相依防呆（BI020, UW603, UW611, UW612, LS028）
 * - 即時計算運費（NT$18,000 免運不含 TW898 事業袋）、訂單總業績、應付總金額
 * - 完整官方 A4 訂購單 (NF-TB-P0901C) 即時預覽與單頁 PDF 列印輸出
 * - Web Share / LINE 分享、常用資料記憶、歷史訂單紀錄、Service Worker 離線快取
 */
(function () {
  'use strict';

  const DRAFT_KEY = 'nefful_tw_mobile_draft_2026_v1';
  const PROFILE_KEY = 'nefful_tw_mobile_profile_v1';
  const HISTORY_KEY = 'nefful_tw_mobile_history_v1';
  const MAX_LINES = 10;

  const FREE_THRESHOLD = window.NEFFUL_CATALOG_META.freeShippingThreshold; // 18000
  const STANDARD_FEE = window.NEFFUL_CATALOG_META.standardShippingFee;     // 150
  const PRODUCTS = window.NEFFUL_PRODUCTS || [];
  const CATEGORIES = window.NEFFUL_CATEGORIES || ['全部'];
  const PRODUCT_MAP = new Map(PRODUCTS.map((p) => [p.code.toUpperCase(), p]));

  // App state
  const state = {
    activeTab: 'catalog',
    search: '',
    category: '全部',
    items: [], // Array of { code, size, color, qty }, max 10 lines
    deliveryMode: 'mail', // 'mail' | 'pickup' | 'island'
    islandFee: 0,
    printNames: false,
    showPaymentSlip: true,
    form: {
      buyerName: '', buyerId: '',
      sponsorName: '', sponsorId: '',
      payerName: '', payerId: '', payerPhone: '',
      agentName: '', agentId: '', agentPhone: '',
      receiverName: '', receiverId: '', receiverPhone: '',
      zip: '', address: '',
      birthday: '', // '' | 'yes' | 'no'
      faxOrder: '', // '' | 'yes' | 'no'
      queueNo: '',
      dupFax: false,
      payDate: '',
      chName: '', chId: '', chPhone: '',
      cardBank: '',
      installment: 'none' // 'none' | '3' | '6'
    },
    // Volatile credit card inputs (never persisted to localStorage)
    volatileCard: {
      cardNo: '',
      cardExp: ''
    }
  };

  // Spec sheet modal state
  let specModal = {
    product: null,
    editIndex: -1, // -1 means adding new item
    size: '',
    color: '',
    qty: 1
  };

  let deferredInstallPrompt = null;
  let toastTimer = null;

  // =========================================================
  // Helpers
  // =========================================================

  function fmt(n) {
    return Number(n || 0).toLocaleString('zh-TW');
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escAttr(str) {
    return esc(str).replace(/'/g, '&#39;');
  }

  function getSizeObj(product, sizeLabel) {
    if (!product) return null;
    return product.sizes.find((s) => s.label === sizeLabel) || product.sizes[0] || null;
  }

  function getDisplaySize(product, sizeLabel) {
    const s = getSizeObj(product, sizeLabel);
    return s ? (s.shortLabel || s.label) : (sizeLabel || '');
  }

  function getValidColors(product, sizeLabel) {
    if (!product) return [];
    return product.colors
      .filter((c) => {
        if (typeof c === 'string') return true;
        return !c.sizes || c.sizes.includes(sizeLabel);
      })
      .map((c) => (typeof c === 'string' ? c : c.label));
  }

  function getRestrictedColorNotes(product) {
    if (!product) return [];
    return product.colors
      .filter((c) => typeof c === 'object' && Array.isArray(c.sizes))
      .map((c) => `${c.label} 僅提供 ${c.sizes.map((sl) => getDisplaySize(product, sl)).join(' / ')}`);
  }

  function getPriceRange(product) {
    const arr = product.sizes.map((s) => s.price);
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    return min === max ? `NT$${fmt(min)}` : `NT$${fmt(min)}～${fmt(max)}`;
  }

  function getPvRange(product) {
    const arr = product.sizes.map((s) => s.pv);
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    return min === max ? `業績 ${fmt(min)}` : `業績 ${fmt(min)}～${fmt(max)}`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  // =========================================================
  // Totals & Shipping Calculation
  // =========================================================

  function computeTotals() {
    let totalQty = 0;
    let subtotal = 0;
    let eligibleSubtotal = 0;
    let excludedAmount = 0;
    let totalPv = 0;

    state.items.forEach((item) => {
      const p = PRODUCT_MAP.get(item.code.toUpperCase());
      if (!p || !item.qty) return;
      const s = getSizeObj(p, item.size);
      if (!s) return;
      const amt = s.price * item.qty;
      const pv = s.pv * item.qty;

      totalQty += item.qty;
      subtotal += amt;
      totalPv += pv;
      if (p.excludeFromFreeShipping) {
        excludedAmount += amt;
      } else {
        eligibleSubtotal += amt;
      }
    });

    const hasItems = state.items.length > 0;
    let shipping = 0;
    let shippingLabel = '運費 (NT$)';
    let miniText = '尚未選擇商品（滿 NT$18,000 免運）';
    let miniClass = 'neutral';
    let progressPct = 0;

    if (hasItems) {
      if (state.deliveryMode === 'pickup') {
        shipping = 0;
        shippingLabel = '運費（現場取貨免運）';
        miniText = '現場取貨免運（NT$0）✓';
        miniClass = 'free';
        progressPct = 100;
      } else if (state.deliveryMode === 'island') {
        shipping = Math.max(0, Number(state.islandFee) || 0);
        shippingLabel = '運費（台灣離島實支）';
        miniText = `台灣離島宅配運費：NT$${fmt(shipping)}`;
        miniClass = '';
        progressPct = 100;
      } else {
        progressPct = Math.min(100, Math.round((eligibleSubtotal / FREE_THRESHOLD) * 100));
        if (eligibleSubtotal >= FREE_THRESHOLD) {
          shipping = 0;
          shippingLabel = '運費（已滿額免運）';
          miniText = '已達 NT$18,000 免運門檻 ✓';
          miniClass = 'free';
        } else {
          shipping = STANDARD_FEE;
          const diff = FREE_THRESHOLD - eligibleSubtotal;
          shippingLabel = excludedAmount > 0
            ? '運費（未滿門檻，不含事業袋）'
            : '運費（未滿 NT$18,000）';
          miniText = `再購 NT$${fmt(diff)} 即享免運${excludedAmount > 0 ? '（不含事業袋）' : ''}`;
          miniClass = '';
        }
      }
    }

    const grandTotal = subtotal + shipping;
    return {
      hasItems,
      lineCount: state.items.length,
      totalQty,
      subtotal,
      eligibleSubtotal,
      excludedAmount,
      shipping,
      shippingLabel,
      totalPv,
      grandTotal,
      miniText,
      miniClass,
      progressPct
    };
  }

  // =========================================================
  // Render Top Mini Bar & Badges
  // =========================================================

  function renderHeaderAndBadges() {
    const t = computeTotals();

    const shipText = document.getElementById('mini-ship-text');
    shipText.textContent = t.miniText;
    shipText.className = `mini-shipping-text ${t.miniClass}`.trim();

    const prog = document.getElementById('mini-ship-progress');
    prog.style.width = `${t.progressPct}%`;
    prog.classList.toggle('done', t.miniClass === 'free');

    document.getElementById('mini-grand-total').textContent = `NT$ ${fmt(t.grandTotal)}`;
    document.getElementById('mini-total-pv').textContent = `業績 ${fmt(t.totalPv)}`;

    const badge = document.getElementById('nav-cart-badge');
    badge.textContent = String(t.lineCount);
    badge.classList.toggle('show', t.lineCount > 0);

    document.getElementById('catalog-slots-label').textContent = `訂購單已用 ${t.lineCount} / ${MAX_LINES} 列`;
  }

  // =========================================================
  // Tab 1: Catalog Rendering
  // =========================================================

  function renderCatalogCats() {
    const el = document.getElementById('catalog-cats');
    el.innerHTML = CATEGORIES.map(
      (cat) =>
        `<button type="button" class="cat-chip${cat === state.category ? ' active' : ''}" data-cat="${escAttr(cat)}">${esc(cat)}</button>`
    ).join('');
  }

  function renderCatalogList() {
    const q = state.search.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      if (state.category !== '全部' && p.category !== state.category) return false;
      if (!q) return true;
      return (
        p.code.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        (p.enName && p.enName.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q) ||
        (p.subCategory && p.subCategory.toLowerCase().includes(q))
      );
    });

    document.getElementById('catalog-count-label').textContent =
      q || state.category !== '全部'
        ? `顯示 ${filtered.length} / ${PRODUCTS.length} 項商品`
        : `共 ${PRODUCTS.length} 項商品`;

    const countInCart = new Map();
    state.items.forEach((it) => {
      countInCart.set(it.code, (countInCart.get(it.code) || 0) + it.qty);
    });

    const list = document.getElementById('catalog-list');
    if (filtered.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔎</div>
          <div class="empty-state-title">找不到符合的商品</div>
          <div class="empty-state-sub">試試輸入商品編號（如 BI020、UW611）或切換分類</div>
        </div>`;
      return;
    }

    list.innerHTML = filtered
      .map((p) => {
        const sizeText = p.sizes.map((s) => s.shortLabel || s.label).join(' / ');
        const colorText = p.colors.map((c) => (typeof c === 'string' ? c : c.label)).join('、');
        const inQty = countInCart.get(p.code) || 0;
        return `
          <div class="product-card" data-open-product="${escAttr(p.code)}">
            <div class="product-card-body">
              <div class="product-top-row">
                <span class="code-pill">${esc(p.code)}</span>
                <span class="cat-mini">${esc(p.category)}</span>
                ${p.excludeFromFreeShipping ? '<span class="warn-mini">不計免運</span>' : ''}
                ${inQty > 0 ? `<span class="in-cart-mini">已選 ${inQty}</span>` : ''}
              </div>
              <div class="product-name">${esc(p.name)}</div>
              <div class="product-meta">尺寸：${esc(sizeText)}｜顏色：${esc(colorText)}</div>
              <div class="product-price-row">
                <span class="product-price">${getPriceRange(p)}</span>
                <span class="product-pv">${getPvRange(p)}</span>
              </div>
            </div>
            <button type="button" class="card-add-btn" data-open-product="${escAttr(p.code)}">選購</button>
          </div>
        `;
      })
      .join('');
  }

  // =========================================================
  // Spec Picker Bottom Sheet
  // =========================================================

  function openSpecModal(code, editIndex) {
    const product = PRODUCT_MAP.get(code.toUpperCase());
    if (!product) return;

    if (editIndex >= 0 && state.items[editIndex]) {
      const existing = state.items[editIndex];
      specModal = {
        product,
        editIndex,
        size: existing.size,
        color: existing.color,
        qty: existing.qty
      };
    } else {
      const defaultSize = product.sizes[0].label;
      const validColors = getValidColors(product, defaultSize);
      specModal = {
        product,
        editIndex: -1,
        size: defaultSize,
        color: validColors[0] || '-',
        qty: 1
      };
    }

    renderSpecModal();
    document.getElementById('spec-backdrop').classList.add('open');
  }

  function closeSpecModal() {
    document.getElementById('spec-backdrop').classList.remove('open');
  }

  function renderSpecModal() {
    const p = specModal.product;
    if (!p) return;

    document.getElementById('spec-code').textContent = p.code;
    document.getElementById('spec-cat').textContent = `${p.category} · ${p.subCategory}`;
    document.getElementById('spec-warn').style.display = p.excludeFromFreeShipping ? 'inline-block' : 'none';
    document.getElementById('spec-title').textContent = p.name;

    const sizeObj = getSizeObj(p, specModal.size);
    document.getElementById('spec-unit-pv').textContent = `單件業績 ${fmt(sizeObj.pv)}`;

    // Render size chips
    document.getElementById('spec-sizes').innerHTML = p.sizes
      .map(
        (s) => `
          <button type="button" class="spec-chip${s.label === specModal.size ? ' active' : ''}" data-spec-size="${escAttr(s.label)}">
            <span>${esc(s.label)}</span>
            <span class="chip-price">NT$${fmt(s.price)}｜業績 ${fmt(s.pv)}</span>
          </button>`
      )
      .join('');

    // Render valid colors for chosen size
    const validColors = getValidColors(p, specModal.size);
    if (!validColors.includes(specModal.color)) {
      specModal.color = validColors[0] || '-';
    }

    document.getElementById('spec-colors').innerHTML = validColors
      .map(
        (c) => `
          <button type="button" class="spec-chip${c === specModal.color ? ' active' : ''}" data-spec-color="${escAttr(c)}">
            ${esc(c)}
          </button>`
      )
      .join('');

    // Restriction notice if product has size-limited colors
    const notes = getRestrictedColorNotes(p);
    const hintEl = document.getElementById('spec-color-hint');
    if (notes.length > 0) {
      hintEl.textContent = `※ 顏色限制：${notes.join('；')}`;
      hintEl.style.display = 'block';
    } else {
      hintEl.style.display = 'none';
    }

    document.getElementById('spec-qty-val').textContent = String(specModal.qty);

    const lineAmt = sizeObj.price * specModal.qty;
    const linePv = sizeObj.pv * specModal.qty;
    const actionLabel = specModal.editIndex >= 0 ? '更新此項規格' : '加入訂購單';
    document.getElementById('btn-confirm-spec').textContent =
      `${actionLabel}・NT$${fmt(lineAmt)}（業績 ${fmt(linePv)}）`;
  }

  function confirmSpecSelection() {
    const p = specModal.product;
    if (!p) return;

    if (specModal.editIndex >= 0) {
      state.items[specModal.editIndex] = {
        code: p.code,
        size: specModal.size,
        color: specModal.color,
        qty: specModal.qty
      };
      showToast(`已更新第 ${specModal.editIndex + 1} 列：${p.code} ${p.name}`);
    } else {
      // If identical code + size + color already exists, increment its quantity!
      const dupIdx = state.items.findIndex(
        (it) => it.code === p.code && it.size === specModal.size && it.color === specModal.color
      );
      if (dupIdx >= 0) {
        state.items[dupIdx].qty = Math.min(999, state.items[dupIdx].qty + specModal.qty);
        showToast(`已合併數量至第 ${dupIdx + 1} 列（共 ${state.items[dupIdx].qty} 件）`);
      } else {
        if (state.items.length >= MAX_LINES) {
          showToast('單張官方訂購單最多 10 列，請先刪除任一項或另開新單');
          return;
        }
        state.items.push({
          code: p.code,
          size: specModal.size,
          color: specModal.color,
          qty: specModal.qty
        });
        showToast(`已加入第 ${state.items.length} 列：${p.code} ${p.name}`);
      }
    }

    closeSpecModal();
    refreshAll();
    saveDraft();
  }

  // =========================================================
  // Tab 2: Cart / Order Lines Rendering
  // =========================================================

  function renderCart() {
    const t = computeTotals();

    // Delivery mode pills
    document.querySelectorAll('#delivery-pills .delivery-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.deliveryMode);
    });
    document.getElementById('island-fee-row').classList.toggle('show', state.deliveryMode === 'island');
    document.getElementById('m-island-fee').value = String(state.islandFee);

    document.getElementById('cart-count-title').textContent = `已選商品明細（${t.lineCount} / ${MAX_LINES} 列）`;

    const container = document.getElementById('cart-container');
    if (state.items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🛍️</div>
          <div class="empty-state-title">訂購明細目前是空的</div>
          <div class="empty-state-sub">前往「選購商品」挑選商品編號、尺寸、顏色與數量</div>
          <button type="button" class="btn-full btn-gold" style="max-width:220px; margin:0 auto;" id="btn-empty-go-catalog">開始選購商品</button>
        </div>`;
    } else {
      container.innerHTML = `
        <div class="cart-list">
          ${state.items
            .map((item, idx) => {
              const p = PRODUCT_MAP.get(item.code.toUpperCase());
              if (!p) return '';
              const s = getSizeObj(p, item.size);
              const amt = s.price * item.qty;
              const pv = s.pv * item.qty;
              return `
                <div class="cart-item">
                  <div class="cart-item-top">
                    <span class="cart-seq">${idx + 1}</span>
                    <div class="cart-item-info">
                      <div class="cart-item-name">
                        <span class="code-pill" style="margin-right:4px;">${esc(p.code)}</span>${esc(p.name)}
                        ${p.excludeFromFreeShipping ? '<span class="warn-mini" style="margin-left:4px;">不計免運</span>' : ''}
                      </div>
                      <div class="cart-item-specs">
                        尺寸：${esc(item.size)}｜顏色：${esc(item.color)}｜單價 NT$${fmt(s.price)}
                      </div>
                    </div>
                    <button type="button" class="cart-delete-btn" data-remove-idx="${idx}">刪除</button>
                  </div>
                  <div class="cart-item-bottom">
                    <div style="display:flex; align-items:center; gap:8px;">
                      <div class="stepper">
                        <button type="button" data-qty-delta="-1" data-idx="${idx}">−</button>
                        <span>${item.qty}</span>
                        <button type="button" data-qty-delta="1" data-idx="${idx}">+</button>
                      </div>
                      <button type="button" class="cart-edit-spec-btn" data-edit-idx="${idx}">改規格</button>
                    </div>
                    <div class="cart-item-totals">
                      <div class="cart-item-amt">NT$ ${fmt(amt)}</div>
                      <div class="cart-item-pv">業績 ${fmt(pv)}</div>
                    </div>
                  </div>
                </div>`;
            })
            .join('')}
        </div>`;
    }

    document.getElementById('sum-qty').textContent = fmt(t.totalQty);
    document.getElementById('sum-subtotal').textContent = `NT$ ${fmt(t.subtotal)}`;
    document.getElementById('sum-shipping-label').textContent = t.shippingLabel;
    document.getElementById('sum-shipping').textContent = `NT$ ${fmt(t.shipping)}`;
    document.getElementById('sum-pv').textContent = fmt(t.totalPv);
    document.getElementById('sum-grand').textContent = `NT$ ${fmt(t.grandTotal)}`;
  }

  // =========================================================
  // Tab 3: Info Form Sync
  // =========================================================

  const FORM_BINDINGS = [
    ['m-buyer-name', 'buyerName'],
    ['m-buyer-id', 'buyerId'],
    ['m-sponsor-name', 'sponsorName'],
    ['m-sponsor-id', 'sponsorId'],
    ['m-payer-name', 'payerName'],
    ['m-payer-id', 'payerId'],
    ['m-payer-phone', 'payerPhone'],
    ['m-agent-name', 'agentName'],
    ['m-agent-id', 'agentId'],
    ['m-agent-phone', 'agentPhone'],
    ['m-receiver-name', 'receiverName'],
    ['m-receiver-id', 'receiverId'],
    ['m-receiver-phone', 'receiverPhone'],
    ['m-zip', 'zip'],
    ['m-address', 'address'],
    ['m-queue-no', 'queueNo'],
    ['m-pay-date', 'payDate'],
    ['m-ch-name', 'chName'],
    ['m-ch-id', 'chId'],
    ['m-ch-phone', 'chPhone'],
    ['m-card-bank', 'cardBank']
  ];

  function syncFormStateToInputs() {
    FORM_BINDINGS.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.value = state.form[key] || '';
    });
    document.getElementById('m-dup-fax').checked = Boolean(state.form.dupFax);
    document.getElementById('m-show-pay-slip').checked = state.showPaymentSlip;
    document.getElementById('m-pay-slip-fields').classList.toggle('hidden', !state.showPaymentSlip);
    document.getElementById('m-print-names').checked = state.printNames;
    document.getElementById('m-card-no').value = state.volatileCard.cardNo;
    document.getElementById('m-card-exp').value = state.volatileCard.cardExp;

    // Choice pill groups
    document.querySelectorAll('[data-choice-group]').forEach((group) => {
      const key = group.dataset.choiceGroup;
      group.querySelectorAll('.choice-pill').forEach((btn) => {
        btn.classList.toggle('active', state.form[key] === btn.dataset.val);
      });
    });
  }

  // =========================================================
  // Official A4 Order Form HTML Builder (Preview + Print)
  // =========================================================

  function cb(checked) {
    return checked ? '☑' : '☐';
  }

  function renderCharBoxes(str, count) {
    const clean = String(str || '').replace(/\D/g, '');
    let out = '';
    for (let i = 0; i < count; i++) {
      out += `<span class="of-box-char">${esc(clean[i] || '')}</span>`;
    }
    return out;
  }

  function buildOfficialSheetHTML() {
    const t = computeTotals();
    const f = state.form;

    // Build 5 rows (1-5 left, 6-10 right)
    let itemRowsHTML = '';
    for (let i = 0; i < 5; i++) {
      const left = renderOfficialCellHalf(i, false);
      const right = renderOfficialCellHalf(i + 5, true);
      itemRowsHTML += `<tr>${left}${right}</tr>`;
    }

    // Parse payment date
    let py = '', pm = '', pd = '';
    if (f.payDate && /^\d{4}-\d{2}-\d{2}$/.test(f.payDate)) {
      [py, pm, pd] = f.payDate.split('-');
    }

    // Card digits (16) and expiry (MM/YYYY)
    const rawCard = state.volatileCard.cardNo.replace(/\D/g, '');
    let cardBoxes = '';
    for (let g = 0; g < 4; g++) {
      if (g > 0) cardBoxes += '<span style="margin:0 2px; font-weight:700;">-</span>';
      cardBoxes += renderCharBoxes(rawCard.slice(g * 4, g * 4 + 4), 4);
    }
    const rawExp = state.volatileCard.cardExp.replace(/\D/g, '');
    const expBoxes = `${renderCharBoxes(rawExp.slice(0, 2), 2)} <span style="margin:0 2px;">/</span> ${renderCharBoxes(rawExp.slice(2, 6), 4)}`;

    const paymentSlipHTML = state.showPaymentSlip
      ? `
        <hr class="of-cut" />
        <div class="of-banner tight">付款內容（用於傳真/電郵訂單）</div>
        <div class="of-paybox">
          <div class="of-pay-row" style="border-bottom:1px solid #999; padding-bottom:3px;">
            <span style="font-size:8px;">* 信用卡盜用為嚴重罪行，違法者可能面臨有期徒刑、拘役或罰金之處罰。</span>
            <span>付款日期：<span class="of-underline" style="min-width:36px; text-align:center;">${esc(py)}</span> 年 <span class="of-underline" style="min-width:24px; text-align:center;">${esc(pm)}</span> 月 <span class="of-underline" style="min-width:24px; text-align:center;">${esc(pd)}</span> 日</span>
          </div>
          <div class="of-pay-row">
            <span>訂單編號：<span class="of-underline" style="min-width:190px;"></span></span>
            <span>發票號碼：<span class="of-underline" style="min-width:190px;"></span></span>
          </div>
          <div class="of-pay-row">
            <span>持卡人姓名：<span class="of-underline" style="min-width:150px;">${esc(f.chName)}</span></span>
            <span>持卡人編號：<span class="of-underline" style="min-width:105px;">${esc(f.chId)}</span></span>
            <span>聯絡電話：<span class="of-underline" style="min-width:120px;">${esc(f.chPhone)}</span></span>
          </div>
          <div class="of-pay-row">
            <span>信用卡號( 16 碼 )：${cardBoxes}</span>
            <span>有效期限 (MM/YYYY)：${expBoxes}</span>
          </div>
          <div class="of-pay-row" style="align-items:flex-start;">
            <div>
              <div>${cb(f.installment === '3' || f.installment === '6')} 分期 &nbsp; ${cb(f.installment === '3')} 三期(中信、台新、玉山、星展) / ${cb(f.installment === '6')} 六期(僅限玉山銀行)</div>
              <div style="margin-top:2px;">${cb(f.installment === 'none')} 不分期</div>
            </div>
            <span>發卡銀行：<span class="of-underline" style="min-width:140px;">${esc(f.cardBank)}</span></span>
          </div>
          <div class="of-pay-row" style="padding-top:3px;">
            <strong>持卡人簽名：<span class="of-underline" style="min-width:220px;"></span></strong>
            <strong>授權付款金額(NT$)：<span class="of-underline" style="min-width:180px; font-size:11px;">${t.hasItems ? fmt(t.grandTotal) : ''}</span></strong>
          </div>
        </div>`
      : '';

    return `
      <div class="official-sheet">
        <div class="of-header">
          <div>
            <svg class="of-logo" viewBox="0 0 120 82" xmlns="http://www.w3.org/2000/svg">
              <g fill="#9b7e43">
                <circle cx="60" cy="6" r="1.7" /><circle cx="60" cy="11.5" r="1.3" />
                <circle cx="71" cy="8.5" r="1.5" /><circle cx="67.5" cy="13.5" r="1.1" />
                <circle cx="80" cy="15" r="1.6" /><circle cx="74" cy="18.5" r="1.1" />
                <circle cx="85" cy="24" r="1.5" /><circle cx="79" cy="25.5" r="1.1" />
                <circle cx="85" cy="34" r="1.5" /><circle cx="79" cy="33" r="1.1" />
                <circle cx="80" cy="43" r="1.5" /><circle cx="74" cy="39.5" r="1.1" />
                <circle cx="71" cy="49" r="1.4" /><circle cx="67.5" cy="44" r="1.1" />
                <circle cx="60" cy="51.5" r="1.6" /><circle cx="60" cy="46" r="1.2" />
                <circle cx="49" cy="49" r="1.4" /><circle cx="52.5" cy="44" r="1.1" />
                <circle cx="40" cy="43" r="1.5" /><circle cx="46" cy="39.5" r="1.1" />
                <circle cx="35" cy="34" r="1.5" /><circle cx="41" cy="33" r="1.1" />
                <circle cx="35" cy="24" r="1.5" /><circle cx="41" cy="25.5" r="1.1" />
                <circle cx="40" cy="15" r="1.6" /><circle cx="46" cy="18.5" r="1.1" />
                <circle cx="49" cy="8.5" r="1.5" /><circle cx="52.5" cy="13.5" r="1.1" />
                <text x="60" y="31.5" text-anchor="middle" font-size="8.2" font-family="Georgia, serif" font-weight="700">NEFFUL</text>
                <text x="60" y="37" text-anchor="middle" font-size="4.3" font-family="Arial, sans-serif">INTERNATIONAL</text>
              </g>
              <text x="60" y="68" text-anchor="middle" fill="#9b7e43" font-size="22" font-family="Georgia, serif" font-weight="700" letter-spacing="1.2">NEFFUL</text>
              <text x="60" y="78" text-anchor="middle" fill="#9b7e43" font-size="7.2" font-family="Arial, sans-serif" font-weight="600" letter-spacing="2.3">INTERNATIONAL</text>
            </svg>
          </div>
          <div class="of-co">
            <div class="en">Nefful International Holdings Pte. Ltd.,Taiwan Branch</div>
            <div class="zh">新加坡商妮芙露國際控股股份有限公司台灣分公司</div>
            <div>10547 台北市松山區長春路 451 號 9 樓</div>
            <div>No.451, Changchun Rd., Songshan Dist., Taipei City, Taiwan (R.O.C.)</div>
            <div><strong>T: +886 2 25471788 &nbsp; F: +886 2 25471728</strong></div>
            <div><strong>W: www.nefful.com.tw &nbsp; E: nefful@nefful.com.tw</strong></div>
          </div>
          <div class="of-branches">
            <div class="city">桃園</div><div><strong>T : +886 3 3566088</strong><br /><strong>F : +886 3 3566363</strong></div>
            <div class="city">台中</div><div><strong>T : +886 4 37070577</strong><br /><strong>F : +886 4 37065068</strong></div>
            <div class="city">高雄</div><div><strong>T : +886 7 3302388</strong><br /><strong>F : +886 7 3331380</strong></div>
          </div>
          <div class="of-right">
            <div>${cb(f.dupFax)} 重複傳真請打勾</div>
            <div>現場燈號：<span class="of-underline" style="min-width:52px;">${esc(f.queueNo)}</span></div>
          </div>
        </div>

        <div class="of-banner">商品訂購單</div>
        <table class="of-table">
          <colgroup>
            <col style="width:14%"><col style="width:19%"><col style="width:14%"><col style="width:19%"><col style="width:14%"><col style="width:20%">
          </colgroup>
          <tbody>
            <tr>
              <td class="of-lbl">買受人姓名</td><td>${esc(f.buyerName)}</td>
              <td class="of-lbl">買受人編號</td><td colspan="3">${esc(f.buyerId)}</td>
            </tr>
            <tr>
              <td class="of-lbl">推薦人姓名</td><td>${esc(f.sponsorName)}</td>
              <td class="of-lbl">推薦人編號</td><td colspan="3">${esc(f.sponsorId)}</td>
            </tr>
            <tr>
              <td class="of-lbl">付款人姓名</td><td>${esc(f.payerName)}</td>
              <td class="of-lbl">付款人編號</td><td>${esc(f.payerId)}</td>
              <td class="of-lbl">付款人電話</td><td>${esc(f.payerPhone)}</td>
            </tr>
            <tr>
              <td class="of-lbl">代辦人姓名</td><td>${esc(f.agentName)}</td>
              <td class="of-lbl">代辦人編號</td><td>${esc(f.agentId)}</td>
              <td class="of-lbl">代辦人電話</td><td>${esc(f.agentPhone)}</td>
            </tr>
          </tbody>
        </table>

        <div class="of-banner">運送資料</div>
        <table class="of-table">
          <colgroup>
            <col style="width:14%"><col style="width:19%"><col style="width:14%"><col style="width:19%"><col style="width:14%"><col style="width:20%">
          </colgroup>
          <tbody>
            <tr>
              <td class="of-lbl">收件人姓名</td><td>${esc(f.receiverName)}</td>
              <td class="of-lbl">收件人編號</td><td>${esc(f.receiverId)}</td>
              <td class="of-lbl">收件人電話</td><td>${esc(f.receiverPhone)}</td>
            </tr>
            <tr>
              <td class="of-lbl">收件人地址</td>
              <td colspan="5">${renderCharBoxes(f.zip, 3)} <span style="margin-left:4px;">${esc(f.address)}</span></td>
            </tr>
          </tbody>
        </table>

        <div class="of-notice">
          <div>訂單付款金額未達 NT$18,000 ( 不含事業袋及輔銷品 ) 需自付基本運費 NT$150，除非另做聲明。</div>
          <div>台灣離島地區之寄送費用，將依照宅配公司規定收取實際運費，恕不在實付滿額 NT$18,000 之免運範圍內，如需配送服務請填寫「代寄貨品聲明書」。</div>
        </div>

        <div class="of-split">
          <div>
            <div style="font-size:10px; font-weight:700; margin-bottom:2px;">${cb(state.deliveryMode === 'pickup')} 現場取貨</div>
            <div style="font-weight:700;">買受人可授權一名代表人前往公司辦理付款或退貨事宜，若發生任何欺瞞、瑕疵或逾越權限之情形，應由付款人或是代辦人自行負責，公司並將依法追究相關賠償責任。</div>
          </div>
          <div>
            <div style="font-size:10px; font-weight:700; margin-bottom:2px;">傳真/電郵 訂單</div>
            <div>◎ 欲郵寄者，請於當日 16:30 前完成付款。</div>
            <div>◎ 所有商品須於付款完成後 7 天之內取貨。如逾期，第 15 天起每日酌收儲物費用 NT$50，以此類推。</div>
          </div>
        </div>

        <div class="of-banner">訂單內容</div>
        <div class="of-meta-bar">
          <div>生日禮：${cb(f.birthday === 'yes')} 是 &nbsp;&nbsp; ${cb(f.birthday === 'no')} 否</div>
          <div>傳真/電郵 訂單：${cb(f.faxOrder === 'yes')} 是 &nbsp;&nbsp; ${cb(f.faxOrder === 'no')} 否</div>
        </div>

        <table class="of-table of-items">
          <colgroup>
            <col style="width:3.2%"><col style="width:11.6%"><col style="width:8.6%"><col style="width:7.2%"><col style="width:4.8%"><col style="width:7.6%"><col style="width:7.0%">
            <col style="width:3.2%"><col style="width:11.6%"><col style="width:8.6%"><col style="width:7.2%"><col style="width:4.8%"><col style="width:7.6%"><col style="width:7.0%">
          </colgroup>
          <thead>
            <tr>
              <th>序</th><th>商品編號</th><th>尺寸</th><th>顏色</th><th>數量</th><th>合計 (NT$)</th><th>業績</th>
              <th class="mid">序</th><th>商品編號</th><th>尺寸</th><th>顏色</th><th>數量</th><th>合計 (NT$)</th><th>業績</th>
            </tr>
          </thead>
          <tbody>${itemRowsHTML}</tbody>
        </table>

        <div class="of-summary">
          <div><span>運費 (NT$)：</span><span>${t.hasItems ? fmt(t.shipping) : ''}</span></div>
          <div><span>訂單總業績：</span><span>${t.hasItems ? fmt(t.totalPv) : ''}</span></div>
          <div><span>應付總金額 (NT$)：</span><span>${t.hasItems ? fmt(t.grandTotal) : ''}</span></div>
        </div>

        <div class="of-terms">
          <ol>
            <li>本訂購單由買受人親簽，若為代辦，代辦人須出示身分證正本核對相關資料，並於本訂購單之代辦人欄位簽章；買受人如另委託第三人付款，應取得受託付款人同意簽名後，向本公司辦理付款事宜。如需良品換貨買受人可授權同組織之上下線或直屬區總一名代表人前往公司辦理良品換貨事宜，若發生任何欺瞞、瑕疵或逾越權限之情形，應由付款人或是代辦人自行負責，公司並將依法追究相關賠償責任。</li>
            <li>基於個人衛生考量（內褲、襪子、口罩）商品售出後，如需更換僅限拆封未使用之同商品更換尺寸及顏色，倘若商品已拆封使用恕無法辦理良品換貨。</li>
            <li>元氣生活系列之保健商品及美妍物語系列之保養品經售出後，除非商品瑕疵，恕無法辦理良品換貨。</li>
            <li>會員若辦理契約退貨，則依該訂單相關活動所獲贈之贈品亦應歸還本公司，若發生贈品遺失或已使用，則應依贈品實際金額或減損價值金額計算，於退款金額內予以扣除。</li>
          </ol>
        </div>

        <div class="of-signs">
          <div><span>買受人：</span><span>簽章</span></div>
          <div><span>付款人：</span><span>簽章</span></div>
          <div><span>代辦人：</span><span>簽章</span></div>
        </div>

        <div class="of-banner">公司專用</div>
        <div class="of-cu">
          <div style="padding:4px 6px; display:flex; flex-direction:column; gap:3px;">
            <div>訂單編號：<span class="of-underline" style="min-width:150px;"></span></div>
            <div>發票號碼：<span class="of-underline" style="min-width:150px;"></span></div>
            <div>支付方式：☐ 現金 &nbsp;☐ 傳真刷卡 &nbsp;☐ 現場刷卡</div>
            <div style="padding-left:45px;">☐ 銀聯卡 ☐ 銀行轉帳 ☐ 郵政劃撥</div>
          </div>
          <div>
            <div class="of-cu-h">特惠活動贈品</div>
            <div class="of-cu-b"></div>
          </div>
          <div>
            <div class="of-cu-h">收款確認</div>
            <div class="of-cu-b">客戶服務部</div>
          </div>
          <div>
            <div class="of-cu-h">取貨確認</div>
            <div class="of-cu-b">商品管理部</div>
          </div>
        </div>

        ${paymentSlipHTML}

        <div class="of-footer">
          24-07 妮芙露國際版權所有<br />NF-TB-P0901C
        </div>
      </div>
    `;
  }

  function renderOfficialCellHalf(idx, isRight) {
    const mid = isRight ? ' class="mid"' : '';
    const item = state.items[idx];
    if (!item) {
      return `<td${mid}>${idx + 1}</td><td></td><td></td><td></td><td></td><td></td><td></td>`;
    }
    const p = PRODUCT_MAP.get(item.code.toUpperCase());
    if (!p) {
      return `<td${mid}>${idx + 1}</td><td></td><td></td><td></td><td></td><td></td><td></td>`;
    }
    const s = getSizeObj(p, item.size);
    const amt = s.price * item.qty;
    const pv = s.pv * item.qty;
    const nameNote = state.printNames ? `<span class="of-item-subname">${esc(p.name)}</span>` : '';
    return `
      <td${mid}>${idx + 1}</td>
      <td class="left">${esc(p.code)}${nameNote}</td>
      <td>${esc(getDisplaySize(p, item.size))}</td>
      <td>${esc(item.color)}</td>
      <td>${item.qty}</td>
      <td class="right">${fmt(amt)}</td>
      <td class="right">${fmt(pv)}</td>
    `;
  }

  function renderOfficialPreviewAndPrint() {
    const html = buildOfficialSheetHTML();
    document.getElementById('preview-viewport').innerHTML = html;
    document.getElementById('print-only-container').innerHTML = html;
  }

  // =========================================================
  // Plain Text Summary & Share / LINE
  // =========================================================

  function buildPlainTextSummary() {
    const t = computeTotals();
    if (!t.hasItems) return '';
    const f = state.form;
    const modeLabel =
      state.deliveryMode === 'pickup'
        ? '現場取貨（免運）'
        : state.deliveryMode === 'island'
          ? '台灣離島配送'
          : '郵寄配送';

    const lines = ['【妮芙露台灣 商品訂購單明細】'];
    if (f.buyerName || f.buyerId) {
      lines.push(`買受人：${f.buyerName || '-'}${f.buyerId ? ` (${f.buyerId})` : ''}`);
    }
    lines.push(`取貨／配送：${modeLabel}`);
    if (state.deliveryMode !== 'pickup' && (f.receiverName || f.address)) {
      lines.push(`收件人：${f.receiverName || '-'} ${f.receiverPhone || ''}`.trim());
      if (f.address) lines.push(`收件地址：${f.zip ? `[${f.zip}] ` : ''}${f.address}`);
    }
    lines.push('------------------------------');

    state.items.forEach((it, idx) => {
      const p = PRODUCT_MAP.get(it.code.toUpperCase());
      if (!p) return;
      const s = getSizeObj(p, it.size);
      const amt = s.price * it.qty;
      const pv = s.pv * it.qty;
      const colorPart = it.color && it.color !== '-' ? ` / ${it.color}` : '';
      lines.push(
        `${idx + 1}. ${p.code} ${p.name}｜${getDisplaySize(p, it.size)}${colorPart} × ${it.qty} ＝ NT$${fmt(amt)}（業績 ${fmt(pv)}）`
      );
    });

    lines.push('------------------------------');
    lines.push(`商品小計：NT$ ${fmt(t.subtotal)}（共 ${t.totalQty} 件）`);
    lines.push(`運費：NT$ ${fmt(t.shipping)}`);
    lines.push(`訂單總業績：${fmt(t.totalPv)}`);
    lines.push(`應付總金額：NT$ ${fmt(t.grandTotal)}`);
    return lines.join('\n');
  }

  function copySummaryText() {
    const text = buildPlainTextSummary();
    if (!text) {
      showToast('目前尚未選擇任何商品');
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('已複製訂購單文字明細'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已複製訂購單文字明細');
    } catch {
      showToast('複製失敗，請手動選取');
    }
    document.body.removeChild(ta);
  }

  function shareToLine() {
    const text = buildPlainTextSummary();
    if (!text) {
      showToast('目前尚未選擇任何商品');
      return;
    }
    if (navigator.share) {
      navigator
        .share({ title: '妮芙露台灣 商品訂購單明細', text })
        .catch(() => {});
    } else {
      // Fallback: copy & open LINE share URL if desired, or copy with friendly prompt
      copySummaryText();
      showToast('已複製明細，可直接貼到 LINE 傳送');
    }
  }

  // =========================================================
  // Persistence: Draft, Saved Profile & Order History
  // =========================================================

  function saveDraft() {
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({
          items: state.items,
          deliveryMode: state.deliveryMode,
          islandFee: state.islandFee,
          printNames: state.printNames,
          showPaymentSlip: state.showPaymentSlip,
          form: state.form
        })
      );
    } catch {
      // ignore
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (Array.isArray(d.items)) state.items = d.items.slice(0, MAX_LINES);
        if (d.deliveryMode) state.deliveryMode = d.deliveryMode;
        state.islandFee = Number(d.islandFee) || 0;
        state.printNames = Boolean(d.printNames);
        state.showPaymentSlip = d.showPaymentSlip !== false;
        if (d.form) Object.assign(state.form, d.form);
      } else {
        // Preload saved profile if no active draft
        const prof = localStorage.getItem(PROFILE_KEY);
        if (prof) Object.assign(state.form, JSON.parse(prof));
      }
    } catch {
      // ignore
    }
  }

  function saveProfile() {
    try {
      const profile = {
        buyerName: state.form.buyerName,
        buyerId: state.form.buyerId,
        sponsorName: state.form.sponsorName,
        sponsorId: state.form.sponsorId,
        payerName: state.form.payerName,
        payerId: state.form.payerId,
        payerPhone: state.form.payerPhone,
        receiverName: state.form.receiverName,
        receiverId: state.form.receiverId,
        receiverPhone: state.form.receiverPhone,
        zip: state.form.zip,
        address: state.form.address
      };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      showToast('已記住常用買受人與收件資料');
    } catch {
      showToast('無法儲存至本機空間');
    }
  }

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveToHistory() {
    const t = computeTotals();
    if (!t.hasItems) {
      showToast('請先加入至少一項商品再儲存紀錄');
      return;
    }
    const list = getHistory();
    const now = new Date();
    const stamp = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    list.unshift({
      id: Date.now(),
      stamp,
      buyerName: state.form.buyerName || '未填買受人',
      itemCount: t.totalQty,
      grandTotal: t.grandTotal,
      totalPv: t.totalPv,
      snapshot: {
        items: JSON.parse(JSON.stringify(state.items)),
        deliveryMode: state.deliveryMode,
        islandFee: state.islandFee,
        form: JSON.parse(JSON.stringify(state.form))
      }
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 20)));
    renderHistoryList();
    showToast('已儲存本筆訂單至歷史紀錄');
  }

  function renderHistoryList() {
    const list = getHistory();
    document.getElementById('history-count').textContent = `${list.length} 筆`;
    const el = document.getElementById('history-list');
    if (list.length === 0) {
      el.innerHTML = '<div style="font-size:13px; color:var(--text-sub); text-align:center; padding:8px 0;">尚無儲存的訂單紀錄</div>';
      return;
    }
    el.innerHTML = list
      .map(
        (rec) => `
          <div class="history-item">
            <div style="min-width:0;">
              <div style="font-size:13.5px; font-weight:700;">${esc(rec.buyerName)} · NT$${fmt(rec.grandTotal)}</div>
              <div class="history-meta">${esc(rec.stamp)}｜${rec.itemCount} 件｜業績 ${fmt(rec.totalPv)}</div>
            </div>
            <div class="history-btns">
              <button type="button" class="mini-btn" data-load-hist="${rec.id}">載入</button>
              <button type="button" class="mini-btn danger" data-del-hist="${rec.id}">刪</button>
            </div>
          </div>`
      )
      .join('');
  }

  function clearCurrentOrder() {
    if (!confirm('確定要清空目前訂購單的商品與欄位嗎？')) return;
    state.items = [];
    state.deliveryMode = 'mail';
    state.islandFee = 0;
    Object.keys(state.form).forEach((k) => {
      state.form[k] = k === 'dupFax' ? false : k === 'installment' ? 'none' : '';
    });
    state.volatileCard = { cardNo: '', cardExp: '' };
    localStorage.removeItem(DRAFT_KEY);
    syncFormStateToInputs();
    refreshAll();
    showToast('已清空訂購單');
  }

  // =========================================================
  // Tab Navigation
  // =========================================================

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
    document.querySelectorAll('.bottom-nav .nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    if (tabName === 'export') {
      renderOfficialPreviewAndPrint();
      renderHistoryList();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function refreshAll() {
    renderHeaderAndBadges();
    renderCatalogList();
    renderCart();
    renderOfficialPreviewAndPrint();
  }

  // =========================================================
  // Event Listeners
  // =========================================================

  function bindEvents() {
    // Bottom nav & quick jump
    document.querySelector('.bottom-nav').addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-btn[data-tab]');
      if (btn) switchTab(btn.dataset.tab);
    });

    document.getElementById('mini-total-jump').addEventListener('click', () => {
      switchTab(state.activeTab === 'cart' ? 'export' : 'cart');
    });

    // Catalog search & categories
    const searchInput = document.getElementById('catalog-search');
    const clearSearchBtn = document.getElementById('btn-search-clear');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      clearSearchBtn.classList.toggle('show', state.search.length > 0);
      renderCatalogList();
    });
    clearSearchBtn.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      clearSearchBtn.classList.remove('show');
      renderCatalogList();
      searchInput.focus();
    });

    document.getElementById('catalog-cats').addEventListener('click', (e) => {
      const chip = e.target.closest('.cat-chip[data-cat]');
      if (!chip) return;
      state.category = chip.dataset.cat;
      renderCatalogCats();
      renderCatalogList();
    });

    document.getElementById('catalog-list').addEventListener('click', (e) => {
      const target = e.target.closest('[data-open-product]');
      if (!target) return;
      openSpecModal(target.dataset.openProduct, -1);
    });

    // Spec modal events
    document.getElementById('btn-close-spec').addEventListener('click', closeSpecModal);
    document.getElementById('spec-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'spec-backdrop') closeSpecModal();
    });

    document.getElementById('spec-sizes').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spec-size]');
      if (!btn) return;
      const prevColor = specModal.color;
      specModal.size = btn.dataset.specSize;
      const validColors = getValidColors(specModal.product, specModal.size);
      if (!validColors.includes(prevColor)) {
        specModal.color = validColors[0] || '-';
        showToast(`「${prevColor}」不支援此尺寸，已自動切換為「${specModal.color}」`);
      }
      renderSpecModal();
    });

    document.getElementById('spec-colors').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spec-color]');
      if (!btn) return;
      specModal.color = btn.dataset.specColor;
      renderSpecModal();
    });

    document.getElementById('spec-qty-minus').addEventListener('click', () => {
      if (specModal.qty > 1) {
        specModal.qty -= 1;
        renderSpecModal();
      }
    });

    document.getElementById('spec-qty-plus').addEventListener('click', () => {
      if (specModal.qty < 999) {
        specModal.qty += 1;
        renderSpecModal();
      }
    });

    document.getElementById('btn-confirm-spec').addEventListener('click', confirmSpecSelection);

    // Cart tab events
    document.getElementById('delivery-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('.delivery-pill[data-mode]');
      if (!btn) return;
      state.deliveryMode = btn.dataset.mode;
      refreshAll();
      saveDraft();
    });

    document.getElementById('m-island-fee').addEventListener('input', (e) => {
      state.islandFee = Math.max(0, Number(e.target.value) || 0);
      renderHeaderAndBadges();
      renderCart();
      renderOfficialPreviewAndPrint();
      saveDraft();
    });

    document.getElementById('btn-go-add-more').addEventListener('click', () => switchTab('catalog'));
    document.getElementById('btn-next-to-info').addEventListener('click', () => switchTab('info'));
    document.getElementById('btn-next-to-export').addEventListener('click', () => switchTab('export'));

    document.getElementById('cart-container').addEventListener('click', (e) => {
      if (e.target.id === 'btn-empty-go-catalog') {
        switchTab('catalog');
        return;
      }
      const delBtn = e.target.closest('[data-remove-idx]');
      if (delBtn) {
        const idx = Number(delBtn.dataset.removeIdx);
        state.items.splice(idx, 1);
        refreshAll();
        saveDraft();
        showToast('已移除此項商品');
        return;
      }
      const editBtn = e.target.closest('[data-edit-idx]');
      if (editBtn) {
        const idx = Number(editBtn.dataset.editIdx);
        if (state.items[idx]) {
          openSpecModal(state.items[idx].code, idx);
        }
        return;
      }
      const qtyBtn = e.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        const idx = Number(qtyBtn.dataset.idx);
        const delta = Number(qtyBtn.dataset.qtyDelta);
        if (state.items[idx]) {
          const next = state.items[idx].qty + delta;
          if (next < 1) {
            state.items.splice(idx, 1);
            showToast('已移除此項商品');
          } else {
            state.items[idx].qty = Math.min(999, next);
          }
          refreshAll();
          saveDraft();
        }
      }
    });

    // Info tab form bindings
    FORM_BINDINGS.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        state.form[key] = el.value;
        saveDraft();
      });
    });

    document.getElementById('m-dup-fax').addEventListener('change', (e) => {
      state.form.dupFax = e.target.checked;
      saveDraft();
    });

    document.getElementById('m-show-pay-slip').addEventListener('change', (e) => {
      state.showPaymentSlip = e.target.checked;
      document.getElementById('m-pay-slip-fields').classList.toggle('hidden', !state.showPaymentSlip);
      saveDraft();
    });

    document.getElementById('m-card-no').addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
      const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1-');
      e.target.value = formatted;
      state.volatileCard.cardNo = formatted;
    });

    document.getElementById('m-card-exp').addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
      const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
      e.target.value = formatted;
      state.volatileCard.cardExp = formatted;
    });

    document.querySelectorAll('[data-choice-group]').forEach((group) => {
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.choice-pill[data-val]');
        if (!btn) return;
        const key = group.dataset.choiceGroup;
        state.form[key] = state.form[key] === btn.dataset.val && key !== 'installment' ? '' : btn.dataset.val;
        syncFormStateToInputs();
        saveDraft();
      });
    });

    document.getElementById('btn-payer-same').addEventListener('click', () => {
      state.form.payerName = state.form.buyerName;
      state.form.payerId = state.form.buyerId;
      syncFormStateToInputs();
      saveDraft();
      showToast('已將買受人帶入付款人');
    });

    document.getElementById('btn-receiver-same').addEventListener('click', () => {
      state.form.receiverName = state.form.buyerName;
      state.form.receiverId = state.form.buyerId;
      syncFormStateToInputs();
      saveDraft();
      showToast('已將買受人帶入收件人');
    });

    document.getElementById('btn-save-profile').addEventListener('click', saveProfile);

    // Export tab actions
    document.getElementById('m-print-names').addEventListener('change', (e) => {
      state.printNames = e.target.checked;
      renderOfficialPreviewAndPrint();
      saveDraft();
    });

    document.getElementById('btn-print-pdf').addEventListener('click', () => {
      renderOfficialPreviewAndPrint();
      window.print();
    });
    window.addEventListener('beforeprint', renderOfficialPreviewAndPrint);
    document.getElementById('btn-share-line').addEventListener('click', shareToLine);
    document.getElementById('btn-copy-text').addEventListener('click', copySummaryText);
    document.getElementById('btn-save-history').addEventListener('click', saveToHistory);
    document.getElementById('btn-clear-order').addEventListener('click', clearCurrentOrder);

    document.getElementById('history-list').addEventListener('click', (e) => {
      const loadBtn = e.target.closest('[data-load-hist]');
      if (loadBtn) {
        const id = Number(loadBtn.dataset.loadHist);
        const rec = getHistory().find((r) => r.id === id);
        if (rec && rec.snapshot) {
          state.items = JSON.parse(JSON.stringify(rec.snapshot.items || []));
          state.deliveryMode = rec.snapshot.deliveryMode || 'mail';
          state.islandFee = Number(rec.snapshot.islandFee) || 0;
          Object.assign(state.form, rec.snapshot.form || {});
          syncFormStateToInputs();
          refreshAll();
          saveDraft();
          showToast('已載入歷史訂單');
        }
        return;
      }
      const delBtn = e.target.closest('[data-del-hist]');
      if (delBtn) {
        const id = Number(delBtn.dataset.delHist);
        const next = getHistory().filter((r) => r.id !== id);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
        renderHistoryList();
        showToast('已刪除該筆歷史紀錄');
      }
    });

    // Install PWA Modal
    document.getElementById('btn-install-app').addEventListener('click', () => {
      document.getElementById('install-backdrop').classList.add('open');
    });
    document.getElementById('btn-close-install').addEventListener('click', () => {
      document.getElementById('install-backdrop').classList.remove('open');
    });
    document.getElementById('install-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'install-backdrop') {
        document.getElementById('install-backdrop').classList.remove('open');
      }
    });
    document.getElementById('btn-trigger-pwa-install').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('android-install-block').style.display = 'none';
      document.getElementById('install-backdrop').classList.remove('open');
    });
  }

  // =========================================================
  // PWA Service Worker & Install Prompt Registration
  // =========================================================

  function setupPWA() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById('android-install-block').style.display = 'block';
    });
  }

  // =========================================================
  // Init
  // =========================================================

  function init() {
    loadDraft();
    renderCatalogCats();
    syncFormStateToInputs();
    refreshAll();
    renderHistoryList();
    bindEvents();
    setupPWA();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
