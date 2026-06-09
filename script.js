const products = [
    { id: 1, name: "DISTRESSED LEATHER JACKET", price: "$1,299", img: "https://placehold.co/600x800/333/ccc?text=LEATHER", category: "outerwear" },
    { id: 2, name: "HAND-PAINTED HOODIE", price: "$899", img: "https://placehold.co/600x800/333/ccc?text=HOODIE", category: "outerwear" },
    { id: 3, name: "RAW HEM DENIM", price: "$649", img: "https://placehold.co/600x800/333/ccc?text=DENIM", category: "bottoms" },
    { id: 4, name: "SILVER SAFETY PIN", price: "$299", img: "https://placehold.co/600x800/333/ccc?text=PIN", category: "accessories" },
    { id: 5, name: "VINTAGE BAND TEE", price: "$399", img: "https://placehold.co/600x800/333/ccc?text=TEE", category: "outerwear" },
    { id: 6, name: "CASHMERE BEANIE", price: "$249", img: "https://placehold.co/600x800/333/ccc?text=BEANIE", category: "accessories" }
];

function renderProducts(containerId = "products-grid") {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = "";
    products.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img class="product-img" src="${prod.img}" alt="${prod.name}">
            <div class="product-title">${prod.name}</div>
            <div class="product-price">${prod.price}</div>
            <button class="buy-btn" data-id="${prod.id}">TAKE IT</button>
        `;
        grid.appendChild(card);
    });

    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            alert("GARAGE VIBES // CASH ONLY");
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("products-grid")) renderProducts("products-grid");
    if (document.getElementById("shop-grid")) renderProducts("shop-grid");
});