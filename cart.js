let cart = [];

function loadCart() {
    const saved = localStorage.getItem('garage_cart');
    cart = saved ? JSON.parse(saved) : [];
}
function saveCart() {
    localStorage.setItem('garage_cart', JSON.stringify(cart));
}
function updateCartCount() {
    const countSpan = document.getElementById('cart-count');
    if (countSpan) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        countSpan.innerText = total;
    }
}
function addToCart(productId) {
    const product = allProducts.find(p => p.id == productId);
    if (!product || !product.in_stock) return;
    const existing = cart.find(item => item.id == productId);
    if (existing) existing.quantity++;
    else cart.push({ id: productId, quantity: 1 });
    saveCart();
    updateCartCount();
    alert(`${product.name} added to cart.`);
}
function attachCartButtons() {
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.removeEventListener('click', window._handler);
        const handler = () => addToCart(parseInt(btn.dataset.id));
        btn.addEventListener('click', handler);
        btn._handler = handler;
    });
}
function renderCartPage() {
    const container = document.getElementById('cart-container');
    if (!container) return;
    const items = cart.map(item => {
        const product = allProducts.find(p => p.id == item.id);
        return { ...item, product };
    }).filter(i => i.product);
    if (items.length === 0) {
        container.innerHTML = '<div class="empty-cart">cart empty. <a href="shop.html">shop now</a></div>';
        return;
    }
    let total = 0;
    let html = '';
    items.forEach(({ product, quantity }) => {
        total += product.price * quantity;
        html += `
            <div class="cart-item">
                <img src="${product.img}" width="80">
                <div>${product.name} x ${quantity} = $${product.price * quantity}</div>
                <button class="remove-btn" data-id="${product.id}">REMOVE</button>
            </div>
        `;
    });
    html += `<div>TOTAL: $${total}</div><button id="checkout">CHECKOUT</button>`;
    container.innerHTML = html;
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            cart = cart.filter(i => i.id != parseInt(btn.dataset.id));
            saveCart();
            renderCartPage();
            updateCartCount();
        });
    });
    document.getElementById('checkout')?.addEventListener('click', () => alert('Cash only. Pick up in garage.'));
}

loadCart();
if (document.getElementById('cart-container')) document.addEventListener('DOMContentLoaded', renderCartPage);
if (document.getElementById('cart-container')) {
    document.addEventListener('DOMContentLoaded', () => {
        renderCartPage();
        updateCartCount();
    });
}