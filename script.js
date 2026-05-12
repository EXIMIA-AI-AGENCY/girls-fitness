document.addEventListener('DOMContentLoaded', () => {
    // Cart Data
    let cart = [];
    
    // DOM Elements
    const cartIcon = document.getElementById('cart-icon');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalPriceEl = document.getElementById('total-price');
    const addCartBtns = document.querySelectorAll('.btn-add-cart');
    const contactForm = document.getElementById('contact-form');

    // Toggle Cart Drawer
    function toggleCart() {
        cartDrawer.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }

    cartIcon.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    // Add to Cart
    addCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const name = e.target.getAttribute('data-name');
            const price = parseFloat(e.target.getAttribute('data-price'));
            const img = e.target.getAttribute('data-img');

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, img, quantity: 1 });
            }

            updateCartUI();
            
            // Visual feedback
            const originalText = e.target.innerText;
            e.target.innerText = '¡Agregado!';
            e.target.style.background = 'var(--primary-pink)';
            e.target.style.color = 'var(--dark-text)';
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.background = 'transparent';
            }, 1000);
        });
    });

    // Remove from Cart
    window.removeFromCart = function(id) {
        cart = cart.filter(item => item.id !== id.toString());
        updateCartUI();
    }

    // Update UI
    function updateCartUI() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align:center; margin-top:2rem; color:#888;">Tu carrito está vacío.</p>';
        }

        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Eliminar</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartCount.innerText = count;
        totalPriceEl.innerText = total.toFixed(2);
    }

    // Initialize UI
    updateCartUI();

    // Handle Contact Form Submit
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.btn-submit');
            const originalText = btn.innerText;
            
            btn.innerText = 'Enviando...';
            
            // Simulate network request
            setTimeout(() => {
                btn.innerText = '¡Mensaje Enviado!';
                btn.style.background = 'var(--primary-pink)';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = 'var(--dark-text)';
                }, 3000);
            }, 1000);
        });
    }
});
