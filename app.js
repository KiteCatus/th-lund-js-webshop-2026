let productsData = [];

const statusMessage = document.getElementById("statusMessage");

// Fetch products
const products = async (category) => {
    try {
        const res = await fetch(`https://dummyjson.com/products/category/${category}`);

        if(!res.ok){
            throw new Error(`HTTP error: ${res.status}`);
        }

        productsData = await res.json();
        statusMessage.style.display = "none";
        return productsData;
    } catch (error) {
        console.error(error);
        statusMessage.textContent = `Ett fel uppstod ${error.message}`;
        statusMessage.style.color = "red";
    }
}

/* products("laptops")
products("mobile-accessories")
products("smartphones")
products("tablets") */