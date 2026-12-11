
let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let selectedCategory = "All";

// PRODUCT ARRAY

let productData = [

    {
        id: 1,
        name: "Headphones",
        category: "Electronics",
        price: 1000,
        originalPrice: 1500,
        rating: 4.5,
        imageUrl: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400"
    },

    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 2000,
        originalPrice: 2500,
        rating: 4.2,
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },

    {
        id: 3,
        name: "Laptop",
        category: "Electronics",
        price: 45000,
        originalPrice: 50000,
        rating: 4.8,
        imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"
    },

    {
        id: 4,
        name: "Mobile Phone",
        category: "Electronics",
        price: 15000,
        originalPrice: 18000,
        rating: 4.4,
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },

    {
        id: 5,
        name: "T-Shirt",
        category: "Clothing",
        price: 500,
        originalPrice: 800,
        rating: 4.1,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },

    {
        id: 6,
        name: "Jeans",
        category: "Clothing",
        price: 1200,
        originalPrice: 1600,
        rating: 4.3,
        imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400"
    },

    {
        id: 7,
        name: "Jacket",
        category: "Clothing",
        price: 1800,
        originalPrice: 2200,
        rating: 4.5,
        imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400"
    },

    {
        id: 8,
        name: "Sneakers",
        category: "Footwear",
        price: 2500,
        originalPrice: 3000,
        rating: 4.6,
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },

    {
        id: 9,
        name: "Sandals",
        category: "Footwear",
        price: 700,
        originalPrice: 1000,
        rating: 4.0,
        imageUrl: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400"
    },

    {
        id: 10,
        name: "JavaScript Book",
        category: "Books",
        price: 600,
        originalPrice: 900,
        rating: 4.7,
        imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
    },

    {
        id: 11,
        name: "HTML Book",
        category: "Books",
        price: 400,
        originalPrice: 600,
        rating: 4.2,
        imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400"
    },

    {
        id: 12,
        name: "CSS Book",
        category: "Books",
        price: 500,
        originalPrice: 750,
        rating: 4.4,
        imageUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400"
    }

];

// LOAD PRODUCTS

async function loadProducts() {

    products = await Promise.resolve(productData);

    displayProducts(products);
    displayCart();

}

// DISPLAY PRODUCTS

function displayProducts(data) {

    let container = document.getElementById("product-container");
    let message = document.getElementById("no-products");

    container.innerHTML = "";

    if (data.length === 0) {
        message.innerText = "No products found";
    } else {
        message.innerText = "";
    }

    data.forEach(function(product) {

        let card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${product.imageUrl}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <p><del>₹${product.originalPrice}</del></p>
            <p class="price">₹${product.price}</p>
            <p>⭐ ${product.rating}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        container.appendChild(card);

    });

}

// SEARCH AND CATEGORY FILTER

function filterProducts() {

    let search = document.getElementById("search").value.toLowerCase();

    let result = products.filter(function(product) {

        let nameMatch = product.name.toLowerCase().includes(search);

        let categoryMatch = selectedCategory === "All" ||
                            product.category === selectedCategory;

        return nameMatch && categoryMatch;

    });

    displayProducts(result);

}

// SEARCH EVENT

document.getElementById("search").addEventListener("input", filterProducts);

// CATEGORY BUTTONS

let buttons = document.querySelectorAll(".category");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterProducts();

    });

});

// ADD TO CART

function addToCart(id) {

    let product = products.find(function(item) {
        return item.id === id;
    });

    let item = cart.find(function(item) {
        return item.id === id;
    });

    if (item) {

        item.quantity++;

    } else {

        cart.push({...product, quantity: 1});

    }

    displayCart();

}

// INCREASE QUANTITY

function increaseQuantity(id) {

    let item = cart.find(function(item) {
        return item.id === id;
    });

    item.quantity++;

    displayCart();

}

// DECREASE QUANTITY

function decreaseQuantity(id) {

    let item = cart.find(function(item) {
        return item.id === id;
    });

    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeItem(id);
        return;

    }

    displayCart();

}

// REMOVE PRODUCT

function removeItem(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();

}

// DISPLAY CART

function displayCart() {

    let container = document.getElementById("cart");

    let total = 0;
    let count = 0;

    container.innerHTML = "";

    cart.forEach(function(item) {

        total += item.price * item.quantity;

        count += item.quantity;

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <p>${item.name}</p>
            <p>₹${item.price}</p>
            <button onclick="decreaseQuantity(${item.id})">-</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQuantity(${item.id})">+</button>
            <button onclick="removeItem(${item.id})">Remove</button>
        `;

        container.appendChild(div);

    });

    document.getElementById("total").innerText = total;

    document.getElementById("cart-count").innerText = count;

    localStorage.setItem("cart", JSON.stringify(cart));

}

// START APPLICATION

loadProducts();
