// Data produk
const products = [
    {
        id: 1,
        name: "Liquid Foundation Matte",
        category: "foundation",
        price: 122300,
        image: "liquid foundation matte.jpeg",
        description: "lip produk dengan tekstur ringan, hasil akhir matte natural, dan coverage tinggi untuk meratakan warna bibir. Tahan lama, nyaman dipakai,serta bisa digunakan langsung atau sebagai dasar sebelum lipstick."
    },
    {
        id: 2,
        name: "Liptint waterproof",
        category: "lipstick",
        price: 99000,
        image: "liptint waterproof.jpeg",
        description: "memberikan warna bibir segar dan natural dengan formula ringan serta mudah meresap. Tahan lama, tidak lengket, dan membuat bibir tetap lembap seharian. Cocok untuk tampilan natural maupun bold dengan layer tambahan."
    },
    {
        id: 3,
        name: "Eyeshadow Palette Natural",
        category: "eyeshadow",
        price: 149000,
        image: "eyeshadow.jpeg",
        description: "Tekstur halus, pigmented, dan mudah dibaurkan, membuat tampilan mata terlihat segar dan elegan sepanjang hari."
    },
    {
        id: 4,
        name: "Cushion Skintific",
        category: "cushion",
        price: 135000,
        image: "cushion skintific.jpeg",
        description: "Cushion Skintific memberikan coverage tinggi dengan hasil natural-glowy, ringan di kulit, melembapkan, dan melindungi dari sinar UV. Cocok untuk semua jenis kulit."
    },
    {
        id: 5,
        name: "Eyebrow Pencil Somethinc",
        category: "Eyebrow",
        price: 69000,
        image: "SOMETHINC BROW WIZ Retractable Eyebrow.jpeg",
        description: "membantu membentuk dan menegaskan alis agar tampak rapi dan natural. Dengan tekstur lembut, mudah diaplikasikan, serta tahan lama, eyebrow membuat tampilan wajah lebih tegas dan proporsional sepanjang hari."
    },
    {
        id: 6,
        name: "Bedak Powder",
        category: "bedak",
        price: 77000,
        image: "bedak powder.jpeg",
        description: "bedak ringan dengan formula halus yang mampu mengontrol minyak berlebih dan memberikan hasil akhir matte natural."
    },
    {
        id: 7,
        name: "Contour Powder",
        category: "Contour",
        price: 120000,
        image: "Contour Powder Kit Contour Essentials.jpeg",
        description: "Powder foundation untuk kulit berminyak"
    },
    {
        id: 8,
        name: "Concealer Cover Perfect",
        category: "Concealer",
        price: 75000,
        image: "concealer skintific.jpeg",
        description: "Lip stain tint dengan warna tahan lama"
    }
];

// Data keranjang
let cart = [];

// DOM Elements
const productGrid = document.querySelector('.product-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const cartModal = document.querySelector('.cart-modal');
const cartBody = document.querySelector('.cart-body');
const cartTotalPrice = document.getElementById('cart-total-price');
const closeCart = document.querySelector('.close-cart');
const checkoutBtn = document.querySelector('.checkout-btn');
const navCartIcon = document.querySelector('.nav-icons a:nth-child(2)');

// Format harga ke Rupiah
function formatRupiah(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

// Render produk
function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.category === filter);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">
                    <span class="price">${formatRupiah(product.price)}</span>
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
    
    // Tambahkan event listener untuk tombol add to cart
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Filter produk
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Hapus class active dari semua tombol
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Tambah class active ke tombol yang diklik
        this.classList.add('active');
        // Render produk dengan filter yang dipilih
        const filter = this.getAttribute('data-filter');
        renderProducts(filter);
    });
});

// Tambah produk ke keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product.name} ditambahkan ke keranjang`);
}

// Hapus produk dari keranjang
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update kuantitas produk di keranjang
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Update tampilan keranjang
function updateCart() {
    // Update jumlah item di ikon keranjang
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartIcon = document.querySelector('.nav-icons a:nth-child(2)');
    
    // Hapus badge jika sudah ada
    const existingBadge = cartIcon.querySelector('.cart-badge');
    if (existingBadge) {
        existingBadge.remove();
    }
    
    // Tambah badge jika ada item di keranjang
    if (cartCount > 0) {
        const badge = document.createElement('span');
        badge.className = 'cart-badge';
        badge.textContent = cartCount;
        badge.style.cssText = `
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: var(--primary);
            color: white;
            border-radius: 50%;
            width: 18px;
            height: 18px;
            font-size: 0.7rem;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        cartIcon.style.position = 'relative';
        cartIcon.appendChild(badge);
    }
    
    // Update modal keranjang
    cartBody.innerHTML = '';
    
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Keranjang belanja Anda kosong</p>
            </div>
        `;
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">${formatRupiah(item.price)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-id="${item.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                        <span class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </span>
                    </div>
                </div>
            `;
            cartBody.appendChild(cartItem);
        });
        
        // Tambah event listener untuk tombol kuantitas dan hapus
        document.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                updateQuantity(id, -1);
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                updateQuantity(id, 1);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                removeFromCart(id);
            });
        });
    }
    
    // Update total harga
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = formatRupiah(total);
}

// Tampilkan notifikasi
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--primary);
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: var(--shadow);
        z-index: 3000;
        transition: var(--transition);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Toggle menu mobile
hamburger.addEventListener('click', function() {
    this.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Buka modal keranjang
navCartIcon.addEventListener('click', function(e) {
    e.preventDefault();
    cartModal.style.display = 'flex';
});

// Tutup modal keranjang
closeCart.addEventListener('click', function() {
    cartModal.style.display = 'none';
});

// Tutup modal keranjang saat klik di luar
window.addEventListener('click', function(e) {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Checkout
checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) {
        showNotification('Keranjang belanja Anda kosong');
    } else {
        showNotification('Terima kasih! Pesanan Anda sedang diproses');
        cart = [];
        updateCart();
        cartModal.style.display = 'none';
    }
});

// Smooth scroll untuk link navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Tutup menu mobile jika terbuka
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Inisialisasi
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCart();
});