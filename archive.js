// archive.js
let currentCategory = 'all';

function renderArchive() {
    const archiveItems = allProducts.filter(p => p.in_stock === false);
    let filtered = archiveItems;
    if (currentCategory !== 'all') {
        filtered = archiveItems.filter(p => p.category === currentCategory);
    }
    
    const grid = document.getElementById('archive-grid');
    if (!grid) return;
    
    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-archive">No sold out items in this category.</div>';
        return;
    }
    
    grid.innerHTML = '';
    filtered.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img class="product-img" src="${prod.img}" alt="${prod.name}">
            <div class="product-title">${prod.name}</div>
            <div class="product-price">$${prod.price}</div>
            <button class="buy-btn sold-out-btn" disabled>SOLD OUT</button>
        `;
        grid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderArchive();
    
    const btns = document.querySelectorAll('.filter-bar .filter-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderArchive(); 
        });
    });
    
    if (typeof updateCartCount === 'function') updateCartCount();
});