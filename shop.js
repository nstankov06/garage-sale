// shop.js
let currentShopCategory = 'all';

function renderShop() {
    let available = allProducts.filter(p => p.in_stock === true);
    if (currentShopCategory !== 'all') {
        available = available.filter(p => p.category === currentShopCategory);
    }
    const grid = document.getElementById('shop-grid');
    if (!grid) return;
    
    if (available.length === 0) {
        grid.innerHTML = '<div class="empty-shop">No items in this category.</div>';
        return;
    }
    
    grid.innerHTML = '';
    available.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img class="product-img" src="${prod.img}" alt="${prod.name}">
            <div class="product-title">${prod.name}</div>
            <div class="product-price">$${prod.price}</div>
            <button class="buy-btn add-to-cart" data-id="${prod.id}">ADD TO CART</button>
        `;
        grid.appendChild(card);
    });
    if (typeof attachCartButtons === 'function') attachCartButtons();
}

document.addEventListener('DOMContentLoaded', () => {
    renderShop();
    const btns = document.querySelectorAll('.filter-bar .filter-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentShopCategory = btn.dataset.category;
            renderShop();
        });
    });
    if (typeof updateCartCount === 'function') updateCartCount();
});