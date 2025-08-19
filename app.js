
const currency = '৳';
const state = {
  products: [],
  cart: JSON.parse(localStorage.getItem('bikrey_cart') || '[]')
};

async function loadProducts() {
  const res = await fetch('products.json');
  state.products = await res.json();
  renderProducts(state.products);
  renderCartCount();
}

function renderProducts(list){
  const grid = document.querySelector('#grid');
  if(!grid) return;
  grid.innerHTML = list.map(p => `
    <div class="card">
      <div class="img">🛍️</div>
      <div class="body">
        <p class="title">${p.title}</p>
        <p class="muted">${p.category}</p>
        <p class="price">${p.currency || currency}${p.price}</p>
        <button class="btn primary" onclick="addToCart('${p.id}')">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

function addToCart(id){
  const found = state.cart.find(it => it.id === id);
  if(found){ found.qty += 1; } else { state.cart.push({id, qty:1}); }
  localStorage.setItem('bikrey_cart', JSON.stringify(state.cart));
  renderCartCount();
  alert('Added to cart');
}

function renderCartCount(){
  const el = document.querySelector('#cart-count');
  if(!el) return;
  const count = state.cart.reduce((a,b)=>a+b.qty,0);
  el.textContent = count;
}

function onSearch(e){
  e.preventDefault();
  const q = (document.querySelector('#q').value || '').toLowerCase();
  const filtered = state.products.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  renderProducts(filtered);
}

function filterBy(cat){
  const filtered = state.products.filter(p => p.category === cat);
  renderProducts(filtered);
}

function resetFilter(){
  renderProducts(state.products);
}

document.addEventListener('DOMContentLoaded', () => {
  if(document.querySelector('#grid')) loadProducts();
  const form = document.querySelector('#search-form');
  if(form) form.addEventListener('submit', onSearch);

  // Vendor form
  const vform = document.querySelector('#vendor-form');
  if(vform){
    vform.addEventListener('submit', (e)=>{
      e.preventDefault();
      const title = document.querySelector('#p-title').value.trim();
      const price = parseInt(document.querySelector('#p-price').value,10) || 0;
      const category = document.querySelector('#p-category').value;
      if(!title) return alert('Title required');
      state.products.push({id: 'P'+(Math.random()*1e6|0), title, price, category, currency});
      alert('Product submitted (demo). In full version, Admin approval required.');
      vform.reset();
    });
  }

  // Cart page
  const cartTable = document.querySelector('#cart-rows');
  if(cartTable){
    loadCartTable(cartTable);
  }
});

function loadCartTable(tbody){
  const map = new Map(state.products.map(p=>[p.id,p]));
  const rows = state.cart.map(item => {
    const p = map.get(item.id) || {title:'Unknown', price:0, currency};
    const subtotal = p.price * item.qty;
    return `<tr>
      <td>${p.title}</td>
      <td><span class="pill">${item.qty}</span></td>
      <td>${p.currency}${p.price}</td>
      <td><strong>${p.currency}${subtotal}</strong></td>
    </tr>`;
  }).join('');
  const total = state.cart.reduce((a,b)=>{
    const p = state.products.find(pp=>pp.id===b.id);
    return a + (p ? p.price*b.qty : 0);
  },0);
  tbody.innerHTML = rows || '<tr><td colspan="4">Cart is empty</td></tr>';
  const totalEl = document.querySelector('#grand-total');
  if(totalEl) totalEl.textContent = currency + total;
}

