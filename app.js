let productsData = [];

const statusMessage = document.getElementById("statusMessage");
const productList = document.getElementById("productContainer");

// Fetch products
const products = async () => {
    try {
        // Smartphones
        const resPhone = await fetch("https://dummyjson.com/products/category/smartphones");

        if(!resPhone.ok){
            throw new Error(`HTTP error: ${res.status}`);
        }

        const dataPhone = await resPhone.json();

        // Tablets
        const resTablet = await fetch("https://dummyjson.com/products/category/tablets");

        if(!resTablet.ok){
            throw new Error(`HTTP error: ${res.status}`);
        }

        const dataTablet = await resTablet.json();

        // Laptops
        const resLaptop = await fetch("https://dummyjson.com/products/category/laptops");

        if(!resLaptop.ok){
            throw new Error(`HTTP error: ${res.status}`);
        }

        const dataLaptop = await resLaptop.json();

        // Mobile accessories
        const resAccessories = await fetch("https://dummyjson.com/products/category/mobile-accessories");

        if(!resAccessories.ok){
            throw new Error(`HTTP error: ${res.status}`);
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
    productList.innerHTML = "";
    if (list.length === 0) {
        productList.textContent = "Ingen produkter hittades.";
        return;
    }

    let html = "";
    
    list.forEach((product) => {
        html += `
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
        `
    });

    productList.innerHTML = html;
}

products();