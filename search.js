// search.js
function performSearch() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    const results = allProducts.filter(p => p.name.toLowerCase().includes(query));
    const container = document.getElementById('search-results');
    if (!container) return;
    
    if (results.length === 0) {
        container.innerHTML = '<p class="empty-search">no trash found</p>';
        return;
    }
    
    container.innerHTML = '';
    results.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        const imgSrc = prod.img || 'https://placehold.co/600x800/333/eee?text=NO+IMAGE';
        card.innerHTML = `
            <img class="product-img" src="${imgSrc}" alt="${prod.name}">
            <div class="product-title">${prod.name}</div>
            <div class="product-price">$${prod.price}</div>
            ${prod.in_stock ? `<button class="buy-btn add-to-cart" data-id="${prod.id}">ADD TO CART</button>` : `<button class="buy-btn sold-out-btn" disabled>SOLD OUT</button>`}
        `;
        container.appendChild(card);
    });
    if (typeof attachCartButtons === 'function') attachCartButtons();
}

document.getElementById('search-btn')?.addEventListener('click', performSearch);
document.getElementById('search-input')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});
document.addEventListener('DOMContentLoaded', () => {
    if (typeof updateCartCount === 'function') updateCartCount();
});