
let cartCount = 0;

const cart = document.getElementById("cart-count");

function addToCart() {
    console.log("more testing checking");
    cartCount += 1;
    cart.textContent = cartCount;
}

console.log("testing", cartCount);

function deletecart() {
    console.log("more testing checking");
    cartCount -= 1;
    cart.textContent = cartCount;
}

console.log("testing", cartCount);