// ============================================================
// app.js — FruitBloom Owner Panel Logic
// ============================================================

// ---- HELPERS ----

function statusInfo(status) {
  const map = {
    "preparing":   { dot: "dot-blue",   label: "Preparing"  },
    "on-the-way":  { dot: "dot-orange", label: "On the way" },
    "delivered":   { dot: "dot-green",  label: "Delivered"  }
  };
  return map[status] || { dot: "dot-blue", label: status };
}

function stockLabel(fruit) {
  if (fruit.stockStatus === "out") return `<span class="fruit-stock stock-out">Out of stock</span>`;
  if (fruit.stockStatus === "low") return `<span class="fruit-stock stock-low">${fruit.stock} ${fruit.unit} left ⚠️</span>`;
  return `<span class="fruit-stock stock-ok">${fruit.stock} ${fruit.unit} in stock</span>`;
}

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

// ---- RENDER CHART ----

function renderChart() {
  const container = document.getElementById("chart-bars");
  if (!container) return;
  const max = Math.max(...APP_DATA.weeklyOrders.map(d => d.orders));
  container.innerHTML = APP_DATA.weeklyOrders.map(d => `
    <div class="bar-col ${d.isToday ? "today" : ""}">
      <div class="bar" style="height: ${Math.round((d.orders / max) * 80)}px"></div>
      <div class="bar-label">${d.day}</div>
    </div>
  `).join("");
}

// ---- RENDER ORDERS ----

function renderOrders() {
  const container = document.getElementById("orders-list");
  if (!container) return;
  const { dot, label } = { dot: "", label: "" };
  container.innerHTML = APP_DATA.orders.map(o => {
    const s = statusInfo(o.status);
    return `
      <div class="order-card" onclick="openOrderModal('${o.id}')">
        <div class="order-avatar ${o.avatarClass}">${o.emoji}</div>
        <div class="order-info">
          <div class="order-name">${o.name}</div>
          <div class="order-detail">${o.items} — ${o.location}</div>
        </div>
        <div class="order-right">
          <div class="order-price">₹${o.price}</div>
          <div class="status-text">
            <span class="status-dot ${s.dot}"></span>${s.label}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ---- RENDER FRUITS ----

function renderFruits() {
  const container = document.getElementById("fruit-grid");
  if (!container) return;
  container.innerHTML = APP_DATA.fruits.map(f => `
    <div class="fruit-card" onclick="openFruitModal('${f.id}')">
      <span class="fruit-emoji">${f.emoji}</span>
      <div class="fruit-name">${f.name}</div>
      <div class="fruit-price">${f.priceLabel}</div>
      ${stockLabel(f)}
      <button class="add-btn" onclick="event.stopPropagation(); openFruitModal('${f.id}')">+</button>
    </div>
  `).join("");
}

// ---- RENDER ZONES ----

function renderZones() {
  const container = document.getElementById("zones-list");
  if (!container) return;
  container.innerHTML = APP_DATA.zones.map(z => `
    <div class="zone-bar">
      <span class="zone-icon">📍</span>
      <div class="zone-text">
        <div class="zone-name">${z.name}</div>
        <div class="zone-sub">${z.sub}</div>
      </div>
      <div class="toggle ${z.active ? "" : "off"}" onclick="toggleZone('${z.id}', this)">
        <div class="toggle-thumb"></div>
      </div>
    </div>
  `).join("");
}

// ---- RENDER TIPS ----

function renderTips() {
  const container = document.getElementById("tips-list");
  if (!container) return;
  container.innerHTML = APP_DATA.tips.map(t => `
    <div class="tip-item">
      <div class="tip-dot"></div>
      <span>${t}</span>
    </div>
  `).join("");
}

// ---- TOGGLE ZONE ----

function toggleZone(id, el) {
  const zone = APP_DATA.zones.find(z => z.id === id);
  if (!zone) return;
  zone.active = !zone.active;
  el.classList.toggle("off", !zone.active);
  showToast(zone.active ? `✅ ${zone.name} enabled` : `🚫 ${zone.name} disabled`);
}

// ---- ORDER MODAL ----

function openOrderModal(id) {
  const order = APP_DATA.orders.find(o => o.id === id);
  if (!order) return;
  const s = statusInfo(order.status);
  showModal(`
    <div class="modal-handle"></div>
    <h3>${order.emoji} Order ${order.id}</h3>
    <p style="font-size:13px; color:var(--text-muted); margin-bottom:16px;">
      ${order.name} · ${order.location} · ${order.time}
    </p>
    <div style="background:var(--cream); border-radius:12px; padding:14px; margin-bottom:16px; font-size:13px; line-height:2;">
      <div>${order.items}</div>
      <div style="font-weight:600; color:var(--text); font-size:15px; margin-top:8px;">Total: ₹${order.price}</div>
    </div>
    <div style="display:flex; gap:10px; margin-bottom:12px;">
      ${order.status !== "delivered" ? `<button class="modal-btn" onclick="markDelivered('${order.id}')">✅ Mark as Delivered</button>` : `<div style="text-align:center; width:100%; color:var(--leaf-deep); font-weight:600;">✅ Already Delivered</div>`}
    </div>
    <button class="modal-cancel" onclick="closeModal()">Close</button>
  `);
}

function markDelivered(id) {
  const order = APP_DATA.orders.find(o => o.id === id);
  if (order) {
    order.status = "delivered";
    renderOrders();
    showToast("✅ Order marked as delivered!");
  }
  closeModal();
}

// ---- FRUIT MODAL ----

function openFruitModal(id) {
  const fruit = APP_DATA.fruits.find(f => f.id === id);
  if (!fruit) return;
  showModal(`
    <div class="modal-handle"></div>
    <h3>${fruit.emoji} ${fruit.name}</h3>
    <p style="font-size:13px; color:var(--text-muted); margin-bottom:16px;">${fruit.priceLabel}</p>
    <label style="font-size:12px; color:var(--text-muted); display:block; margin-bottom:6px;">Update stock quantity (${fruit.unit})</label>
    <input type="number" id="stock-input" value="${fruit.stock}" min="0" placeholder="Enter stock amount" />
    <label style="font-size:12px; color:var(--text-muted); display:block; margin-bottom:6px; margin-top:4px;">Update price (₹)</label>
    <input type="number" id="price-input" value="${fruit.price}" min="0" placeholder="Enter price" />
    <button class="modal-btn" onclick="updateFruit('${fruit.id}')">💾 Save Changes</button>
    <button class="modal-cancel" onclick="closeModal()">Cancel</button>
  `);
}

function updateFruit(id) {
  const fruit = APP_DATA.fruits.find(f => f.id === id);
  const newStock = parseInt(document.getElementById("stock-input").value) || 0;
  const newPrice = parseInt(document.getElementById("price-input").value) || 0;
  if (fruit) {
    fruit.stock = newStock;
    fruit.price = newPrice;
    fruit.priceLabel = `₹${newPrice} / ${fruit.unit}`;
    fruit.stockStatus = newStock === 0 ? "out" : newStock <= 8 ? "low" : "ok";
    renderFruits();
    showToast(`✅ ${fruit.name} updated!`);
  }
  closeModal();
}

// ---- GENERIC MODAL ----

let modalEl = null;

function showModal(html) {
  if (!modalEl) {
    modalEl = document.createElement("div");
    modalEl.className = "modal-overlay";
    modalEl.innerHTML = `<div class="modal" id="modal-inner"></div>`;
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeModal();
    });
    document.body.appendChild(modalEl);
  }
  document.getElementById("modal-inner").innerHTML = html;
  requestAnimationFrame(() => modalEl.classList.add("show"));
}

function closeModal() {
  if (modalEl) modalEl.classList.remove("show");
}

// ---- TAB SWITCHING ----

function switchTab(el, tab) {
  document.querySelectorAll(".bnav-item").forEach(i => i.classList.remove("active"));
  el.classList.add("active");

  // For now all tabs show home. You can add more pages later!
  const msgs = {
    orders:   "📦 Orders page coming soon!",
    fruits:   "🍊 Full Fruits page coming soon!",
    delivery: "🚴 Delivery tracker coming soon!",
    settings: "⚙️ Settings page coming soon!"
  };
  if (msgs[tab]) showToast(msgs[tab]);
}

// ---- INIT ----

document.addEventListener("DOMContentLoaded", () => {
  renderChart();
  renderOrders();
  renderFruits();
  renderZones();
  renderTips();
});