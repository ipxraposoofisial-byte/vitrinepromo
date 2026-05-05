// ==========================================
// DADOS DOS PRODUTOS - SEUS PRODUTOS REAIS
// ==========================================

const AFFILIATE_PRODUCTS = [
    {
        id: 1,
        name: "Blusa Feminina Brasil T-shirt Verão Algodão",
        price: 31.96,
        originalPrice: 49.90,
        rating: 4.7,
        reviews: 342,
        sales: "3mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81zul-mku7d8k8n2f661_tn",
        affiliateLink: "https://s.shopee.com.br/4fspFIRhoS",
        badge: "Best Seller",
        category: "Moda"
    },
    {
        id: 2,
        name: "Kit Moletom Brasil Unissex Casaco Flanelado Algodão Premium",
        price: 71.96,
        originalPrice: 129.90,
        rating: 4.8,
        reviews: 156,
        sales: "31+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81zu3-mktrr54ipds30b@resize_w900_nl.webp",
        affiliateLink: "https://s.shopee.com.br/4qCFRbR4TV",
        badge: "Premium",
        category: "Moda"
    },
    {
        id: 3,
        name: "Camiseta Masculina Brasil 2026 Manga Curta com Gola Redonda",
        price: 19.99,
        originalPrice: 39.90,
        rating: 4.6,
        reviews: 89,
        sales: "41+ vendidos",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-8260a-mj6zyu8w3dogd4@resize_w900_nl.webp",
        affiliateLink: "https://s.shopee.com.br/50VfduQR8Y",
        category: "Moda"
    },
    {
        id: 4,
        name: "Blusa de Frio do Brasil Moletom Canguru Torcedor Unissex",
        price: 39.15,
        originalPrice: 69.90,
        rating: 4.7,
        reviews: 128,
        sales: "6+ vendidos",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-8261y-mlfabfms7vnlc5.webp",
        affiliateLink: "https://s.shopee.com.br/5Ap5qDPnnb",
        category: "Moda"
    },
    {
        id: 5,
        name: "Copo Térmico 473ml Personalizado Brasil Com Abridor Integrado",
        price: 42.20,
        originalPrice: 79.90,
        rating: 4.8,
        reviews: 234,
        sales: "112+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lu-mmiv5l9yvbwne0@resize_w900_nl.webp",
        affiliateLink: "https://s.shopee.com.br/16zgijTHc",
        badge: "Exclusivo",
        category: "Casa e Decoração"
    },
    {
        id: 6,
        name: "Cropped Top Feminino Personalizado Copa 2026 ESTHER",
        price: 29.44,
        originalPrice: 59.90,
        rating: 4.7,
        reviews: 267,
        sales: "1mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mallotfak3v317_tn",
        affiliateLink: "https://s.shopee.com.br/BQPt1ipwf",
        category: "Moda"
    },
    {
        id: 7,
        name: "Calça Baggy Masculina Jeans Boca Larga Balão Y2K Streetwear",
        price: 62.33,
        originalPrice: 99.90,
        rating: 4.8,
        reviews: 445,
        sales: "6mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820ln-mm17b1goupdsf3_tn",
        affiliateLink: "https://s.shopee.com.br/Ljq5KiCbi",
        badge: "Top Trend",
        category: "Moda"
    },
    {
        id: 8,
        name: "Camiseta Polo Scarface Graphic Tees Estampada Streetwear",
        price: 65.28,
        originalPrice: 99.90,
        rating: 4.6,
        reviews: 156,
        sales: "8+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m7-mmun56covrb832_tn",
        affiliateLink: "https://s.shopee.com.br/W3GHdhZGl",
        category: "Moda"
    },
    {
        id: 9,
        name: "Fone Bluetooth Sem Fio P9 TWS Macaron Headphone",
        price: 22.99,
        originalPrice: 49.90,
        rating: 4.8,
        reviews: 1523,
        sales: "100mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lomqjeb9ouk2cc_tn",
        affiliateLink: "https://s.shopee.com.br/gMgTwgvvo",
        badge: "Mais Vendido",
        category: "Eletrônicos"
    },
    {
        id: 10,
        name: "Short Alfaiataria Feminino Social Com Cinto Cintura Alta",
        price: 20.80,
        originalPrice: 49.90,
        rating: 4.7,
        reviews: 289,
        sales: "4mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lr-mlava1d1kd1je3_tn",
        affiliateLink: "https://s.shopee.com.br/qg6gFgIar",
        badge: "Promoção",
        category: "Moda"
    },
    {
        id: 11,
        name: "Macaquinho Feminino Academia Canelado Forro Duplo Yoga",
        price: 29.99,
        originalPrice: 59.90,
        rating: 4.7,
        reviews: 178,
        sales: "1mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-81zur-mj0qaylepg5h89@resize_w900_nl.webp",
        affiliateLink: "https://s.shopee.com.br/10zWsYffFu"
    },
    {
        id: 12,
        name: "Fone de Ouvido Bluetooth Mono à Prova d'Água Com Microfone",
        price: 14.39,
        originalPrice: 39.90,
        rating: 4.8,
        reviews: 1234,
        sales: "90mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/sg-11134301-7rd6s-m7i0c05kwmwf29@resize_w900_nl.webp",
        affiliateLink: "https://s.shopee.com.br/1BIx4rf1ux",
        badge: "2x1",
        category: "Eletrônicos"
    },
    {
        id: 13,
        name: "Bolsa Feminina de Ombro Estilo Baguete Blogueira",
        price: 25.90,
        originalPrice: 59.90,
        rating: 4.7,
        reviews: 421,
        sales: "10mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-825b3-mfybd8peeozw1a_tn",
        affiliateLink: "https://s.shopee.com.br/1LcNHAeOa0",
        category: "Acessórios"
    },
    {
        id: 14,
        name: "Vestido Longo Casual Básico Feminino Ribana Manga Canelada",
        price: 41.99,
        originalPrice: 79.90,
        rating: 4.8,
        reviews: 367,
        sales: "1mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820ls-mlyafxs0y32c38_tn",
        affiliateLink: "https://s.shopee.com.br/1VvnTTdlF3",
        category: "Moda"
    },
    {
        id: 15,
        name: "Comedouro e Bebedouro Automático Premium Pet 2em1",
        price: 59.90,
        originalPrice: 99.90,
        rating: 4.8,
        reviews: 289,
        sales: "1mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820ln-mlqdgaxe3fnr20_tn",
        affiliateLink: "https://s.shopee.com.br/1gFDfmd7u6",
        badge: "Pet",
        category: "Casa e Decoração"
    },
    {
        id: 16,
        name: "Parafusadeira Furadeira 48V 2 Baterias Com Maleta",
        price: 98.99,
        originalPrice: 149.90,
        rating: 4.8,
        reviews: 512,
        sales: "40mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m106y9pfreou43_tn",
        affiliateLink: "https://s.shopee.com.br/1qYds5cUZ9",
        badge: "Top Ferramenta",
        category: "Acessórios"
    },
    {
        id: 17,
        name: "Rack de Armazenamento de Banheiro Alumínio Dourado",
        price: 37.50,
        originalPrice: 69.90,
        rating: 4.7,
        reviews: 198,
        sales: "2mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/cn-11134207-820l4-meurxjnzqfi8c1_tn",
        affiliateLink: "https://s.shopee.com.br/20s44ObrEC",
        category: "Casa e Decoração"
    },
    {
        id: 18,
        name: "UNITERMI Chaleira Elétrica 1,8 Litros Inox para Chá e Café",
        price: 49.99,
        originalPrice: 89.90,
        rating: 4.8,
        reviews: 634,
        sales: "20mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820ly-mn8vyu71escg8d_tn",
        affiliateLink: "https://s.shopee.com.br/2BBUGhbDtF",
        badge: "Cozinha",
        category: "Casa e Decoração"
    },
    {
        id: 19,
        name: "Calça Baggy Balão Jeans Estonado Retrô Cós de Botão",
        price: 69.99,
        originalPrice: 109.90,
        rating: 4.7,
        reviews: 445,
        sales: "5mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mg50keqns4cl41_tn",
        affiliateLink: "https://s.shopee.com.br/2LUuT0aaYI",
        category: "Moda"
    },
    {
        id: 20,
        name: "Kit Com 5 Cuecas Boxer Masculina Microfibra Premium",
        price: 29.88,
        originalPrice: 59.90,
        rating: 4.7,
        reviews: 267,
        sales: "2mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-miaf9c09r6rl9f_tn",
        affiliateLink: "https://s.shopee.com.br/2VoKfJZxDL",
        category: "Moda"
    },
    {
        id: 21,
        name: "Fone Bluetooth Sem Fio M10 TWS",
        price: 23.99,
        originalPrice: 39.90,
        rating: 4.5,
        reviews: 267,
        sales: "5mil+ vendidos",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-82284-mhifcwzsmh3552.webp",
        affiliateLink: "https://s.shopee.com.br/AKXC2SyaMm",
        category: "Eletrônicos"
    }
];

// ==========================================
// INICIALIZAÇÃO
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    renderProducts();
    setFooterYear();
});

// ==========================================
// MOBILE MENU
// ==========================================

function initializeMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOverlay = document.getElementById('menu-overlay');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        menuOverlay.classList.add('active');
    });

    closeMenuBtn.addEventListener('click', () => {
        closeMobileMenu();
    });

    menuOverlay.addEventListener('click', () => {
        closeMobileMenu();
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.menu-item, .menu-category').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    mobileMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
}

// ==========================================
// RENDERIZAÇÃO DE PRODUTOS
// ==========================================

function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    
    AFFILIATE_PRODUCTS.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const discount = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
        <div class="product-image-container">
            <img 
                src="${product.image}" 
                alt="${product.name}" 
                class="product-image"
                loading="lazy"
            />
            ${product.badge ? `
                <span class="product-badge">${product.badge}</span>
            ` : ''}
            <span class="product-discount">-${discount}%</span>
        </div>
        
        <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            
            <div class="product-rating">
                <span class="product-stars">★</span>
                <span class="product-rating-value">${product.rating}</span>
                <span class="product-rating-count">(${product.reviews})</span>
            </div>

            <div class="product-pricing">
                <div class="product-original-price">
                    <span class="product-original-price-text">R$ ${product.originalPrice.toFixed(2).replace('.',',')}</span>
                    <span class="product-sales">${product.sales}</span>
                </div>
                <div class="product-price-container">
                    <span class="product-price-label">R$ </span><span class="product-price-value">${product.price.toFixed(2).replace('.',',')}</span>
                </div>

                <a 
                    href="${product.affiliateLink}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="product-buy-link"
                >
                    Comprar Agora
                    <span>↗️</span>
                </a>
            </div>
        </div>
    `;

    return card;
}

// ==========================================
// FOOTER
// ========================================== 

function setFooterYear() {
    const footerYear = document.getElementById('footer-year');
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} PromoShoppe Vitrine de Afiliados. Todos os direitos reservados.`;
}

// ==========================================
// ESTADO E FUNÇÕES DE FILTRO
// ==========================================

let currentCategory = 'Todos';
let currentSearch = '';

function filterProducts() {
    const productsGrid = document.getElementById('products-grid');
    const filtered = AFFILIATE_PRODUCTS.filter(product => {
        const category = product.category || 'Moda'; // Valor padrão
        const matchCategory = currentCategory === 'Todos' || category === currentCategory;
        const matchSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase());
        return matchCategory && matchSearch;
    });

    productsGrid.innerHTML = '';
    
    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem;">
                <p style="color: var(--text-secondary); font-size: 1.125rem;">
                    Nenhum produto encontrado para sua busca.
                </p>
            </div>
        `;
        return;
    }

    filtered.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// ==========================================
// SEARCH FUNCTIONALITY
// ==========================================

document.querySelectorAll('.search-input').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(input.value);
        }
    });

    input.addEventListener('input', (e) => {
        performSearch(e.target.value);
    });
});

document.querySelectorAll('.search-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.previousElementSibling;
        performSearch(input.value);
    });
});

function performSearch(searchTerm) {
    currentSearch = searchTerm;
    filterProducts();
}

// ==========================================
// CATEGORY BUTTONS
// ==========================================

document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active state from all buttons
        document.querySelectorAll('.category-btn').forEach(b => {
            b.classList.remove('active-category');
            b.style.borderBottom = 'none';
            b.style.fontWeight = '500';
            b.style.color = 'var(--text-secondary)';
        });

        // Add active state to clicked button
        const category = btn.textContent.trim();
        currentCategory = category;
        btn.classList.add('active-category');
        btn.style.borderBottom = '2px solid var(--primary-color)';
        btn.style.fontWeight = '700';
        btn.style.color = 'var(--primary-color)';

        filterProducts();
    });
});

// ==========================================
// VIEW ALL BUTTON
// ==========================================

document.querySelector('.view-all-btn').addEventListener('click', () => {
    currentCategory = 'Todos';
    currentSearch = '';
    
    // Reset all buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active-category');
        btn.style.borderBottom = 'none';
        btn.style.fontWeight = '500';
        btn.style.color = 'var(--text-secondary)';
    });
    
    // Add active to Todos button
    document.querySelectorAll('.category-btn').forEach(btn => {
        if (btn.textContent.trim() === 'Todos') {
            btn.classList.add('active-category');
            btn.style.borderBottom = '2px solid var(--primary-color)';
            btn.style.fontWeight = '700';
            btn.style.color = 'var(--primary-color)';
        }
    });

    filterProducts();
});

// ==========================================
// COPA DO MUNDO FILTER
// ==========================================

document.getElementById('copa-filter-btn').addEventListener('click', () => {
    currentCategory = 'Todos';
    currentSearch = 'brasil';
    
    // Reset all category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active-category');
        btn.style.borderBottom = 'none';
        btn.style.fontWeight = '500';
        btn.style.color = 'var(--text-secondary)';
    });

    // Scroll to products
    document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
    
    filterProducts();
});
