let productsData = [];
let cartItems = [];

const statusMessage = document.getElementById("statusMessage");
const productList = document.getElementById("productContainer");

const categorySelect = document.getElementById("filter-category");
const priceSelect = document.getElementById("sort-price");
const lettersSelect = document.getElementById("sort-letters");

const hamMenu = document.getElementById("hamMenu");
const navLinks = document.getElementById("navLinks");
const shopCart = document.getElementById("shopCart");
const cart = document.getElementById("cart");
const cartClose = document.getElementById("cartClose");

const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");

const orderButton = document.getElementById("order-btn");

// Fetch products
const products = async () => {
    try {
        // Smartphones
        const resPhone = await fetch("https://dummyjson.com/products/category/smartphones");

        if(!resPhone.ok){
            throw new Error(`HTTP error: ${resPhone.status}`);
        }

        const dataPhone = await resPhone.json();

        // Tablets
        const resTablet = await fetch("https://dummyjson.com/products/category/tablets");

        if(!resTablet.ok){
            throw new Error(`HTTP error: ${resTablet.status}`);
        }

        const dataTablet = await resTablet.json();

        // Laptops
        const resLaptop = await fetch("https://dummyjson.com/products/category/laptops");

        if(!resLaptop.ok){
            throw new Error(`HTTP error: ${resLaptop.status}`);
        }

        const dataLaptop = await resLaptop.json();

        // Mobile accessories
        const resAccessories = await fetch("https://dummyjson.com/products/category/mobile-accessories");

        if(!resAccessories.ok){
            throw new Error(`HTTP error: ${resAccessories.status}`);
        }

        const dataAccessories = await resAccessories.json();

        productsData = [...dataPhone.products, ...dataTablet.products, ...dataLaptop.products, ...dataAccessories.products];
        statusMessage.textContent = "";
        renderProducts(productsData);
    } catch (error) {
        console.error(error);
        statusMessage.textContent = `Ett fel uppstod ${error.message}`;
        statusMessage.style.color = "red";
    }
}

// Render products
const renderProducts = (list) => {
    if (list.length === 0) {
        productList.textContent = "Inga produkter hittades.";
        return;
    }

    productList.innerHTML = list
        .map((product) => `
            <div class="product-card">
                <div>
                    <img src="${product.thumbnail}" alt="${product.title}">
                    <h3>${product.title}</h3>
                </div>

                <div>
                    <p class="product-category">${product.category}</p>
                    <p class="product-price">${product.price}.-</p>
                    <button class="add-btn" data-id="${product.id}">Lägg i varukorg</button>
                </div>
            </div>
        `)
        .join("");
}

// Filter and sort by categories, price and letters
const updateList = () => {
    let result = [...productsData];

    // Filter by categories
    result = result.filter((product) =>
        categorySelect.value === product.category || categorySelect.value === "all"
    );

    // Sort by price
    if (priceSelect.value === "low-high") {
        result.sort((a, b) => a.price - b.price);
    } else if (priceSelect.value === "high-low") {
        result.sort((a, b) => b.price - a.price);
    }

    // Sort by letters
    if (lettersSelect.value === "a-z") {
        result.sort((a, b) => a.title.localeCompare(b.title, "sv"));
    } else if (lettersSelect.value === "z-a") {
        result.sort((a, b) => b.title.localeCompare(a.title, "sv"));
    }

    renderProducts(result);
}

// Call funktions
categorySelect.addEventListener("change", updateList);

priceSelect.addEventListener("change", () => {
    lettersSelect.value = "standard";
    updateList();
});

lettersSelect.addEventListener("change", () => {
    priceSelect.value = "standard";
    updateList();
});

// Hamburger menu
hamMenu.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Close the menu 
navLinks.addEventListener("click", () => {
   navLinks.classList.remove("open");
});

// Shopping cart - Mobile
shopCart.addEventListener("click", () => {
    cart.classList.add("open");
});

// Close shopping cart
cartClose.addEventListener("click", () => {
    cart.classList.remove("open");
});

// Button for the shopping cart
productList.addEventListener("click", (event) => {
    const button = event.target.closest(".add-btn");
    if (!button) return;

    const productId = Number(button.dataset.id);
    const product = productsData.find((p) => p.id === productId);

    addToCart(product);
});

// Add product to the shopping cart
const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            alert("Produkten är slutsåld!");
            return;
        }
    
        existingItem.quantity++;
    } else {
        cartItems.push({
            id: product.id,
            title: product.title,
            price: product.price,
            stock: product.stock,
            thumbnail: product.thumbnail,
            quantity: 1,
        })
    }

    renderCart();
}

// Render shopping cart
const renderCart = () => {
    if (cartItems.length === 0) {
        cartList.innerHTML = `<li class="empty-cart">Varukorgen är tom.</li>`;
        cartTotal.textContent = "0";
        return;
    }

    cartList.innerHTML = cartItems
    .map((product) => `
        <li class="cart-item">
            <div>
                <h3>${product.title}</h3>
                <p>${product.quantity} st × ${product.price}.-</p>
                <p class="cart-item-total">${(product.price * product.quantity).toFixed(2)}.-</p>
            </div>
            <div>
                <button data-action="decrease" data-id="${product.id}">−</button>
                <button data-action="increase" data-id="${product.id}">+</button>
                <button data-action="remove" data-id="${product.id}">Ta bort</button>
            </div>
        </li>
    `)
    .join("");

    const total = cartItems.reduce((sum, product) => sum + product.price * product.quantity, 0);
    cartTotal.textContent = total.toFixed(2);
};

// Increase, decrease or remove product from the shopping cart
cartList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const productId = Number(button.dataset.id);
    const product = cartItems.find((p) => p.id === productId);

    if (button.dataset.action === "increase" && product.quantity < product.stock) {
        product.quantity++;
    }

    if (button.dataset.action === "decrease" && product.quantity > 1) {
        product.quantity--;
    }

    if (button.dataset.action === "remove") {
        product.quantity = 0;
    }

    cartItems = cartItems.filter((item) => item.quantity > 0);

    renderCart();
});

// Order button
orderButton.addEventListener("click", () => {
    if (cartItems.length === 0) {
        alert("Varukorgen är tom!");
        return;
    }

    alert("Tack för din beställning!");
    cartItems = [];
    renderCart();
});

renderCart();
products();