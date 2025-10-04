const products = [
    {name:'Product A', category:'Electronics', price:299, rating:4.5},
    {name:'Product B', category:'Clothing', price:49, rating:4.0},
    {name:'Product C', category:'Electronics', price:199, rating:4.7},
    {name:'Product D', category:'Books', price:19, rating:4.2},
    {name:'Product E', category:'Clothing', price:89, rating:3.9},
];

const productContainer = document.getElementById('product-list');
const categorySelect = document.getElementById('category-filter');
const sortSelect = document.getElementById('sort-filter');

function renderProducts(items) {
    productContainer.innerHTML = '';
    items.forEach(product => {
        const div = document.createElement('div');
        div.classList.add('product-card');
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: $${product.price}</p>
            <p>Rating: ${product.rating}</p>
        `;
        productContainer.appendChild(div);
    });
}

// Filter products
categorySelect.addEventListener('change', () => {
    let filtered = products;
    const cat = categorySelect.value;
    if(cat !== 'all') filtered = products.filter(p => p.category === cat);
    renderProducts(filtered);
});

// Sort products
sortSelect.addEventListener('change', () => {
    let sorted = [...products];
    const sortBy = sortSelect.value;
    if(sortBy === 'price-asc') sorted.sort((a,b) => a.price - b.price);
    if(sortBy === 'price-desc') sorted.sort((a,b) => b.price - a.price);
    if(sortBy === 'rating-desc') sorted.sort((a,b) => b.rating - a.rating);
    renderProducts(sorted);
});

// Initial render
renderProducts(products);
