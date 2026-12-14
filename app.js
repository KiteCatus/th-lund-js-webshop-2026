let productsData = [];

const statusMessage = document.getElementById("statusMessage");
const productList = document.getElementById("productContainer");

// Fetch products
const products = async (category) => {
    try {
        const res = await fetch(`https://dummyjson.com/products/category/${category}`);

        if(!res.ok){
            throw new Error(`HTTP error: ${res.status}`);
        }

        const data = await res.json();
        productsData = data.products;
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

products("laptops");
/* products("mobile-accessories")
products("smartphones")
products("tablets") */