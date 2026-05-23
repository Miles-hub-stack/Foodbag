const products = [
  {
    id: 1,
    name: "KFC - King Bucket",
    price: 5000,
    image: "/Rectangle 28.png",
  },
  {
    id: 2,
    name: "Zinger Burger",
    price: 3600,
    image: "/Rectangle 28.png",
  },
  {
    id: 3,
    name: "Chicken Strips",
    price: 1450,
    image: "/Rectangle 28.png",
  },
  {
    id: 4,
    name: "Yamilicious",
    price: 900,
    image: "/Rectangle 28.png",
  },
  {
    id: 5,
    name: "Refuel Max",
    price: 1200,
    image: "/Rectangle 28 (3).png",
  },
  {
    id: 6,
    name: "Express meal",
    price: 2000,
    image: "/Rectangle 28 (2).png",
  },
  {
    id: 7,
    name: "Citizen meal",
    price: 1500,
    image: "/Rectangle 28 (1).png",
  },
  {
    id: 8,
    name: "Crunchy wings",
    price: "1750",
    image: "Rectangle 28 (1).png",
  },
];

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();

  console.log("Added to cart:", product.name);
}

function removeFromCart(productId) {
  // Step 1: Get current cart from localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Step 2: Remove the product from cart array
  cart = cart.filter((item) => item.id !== productId);

  // Step 3: Save updated cart back to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();

  // Success feedback
  console.log("Removed from cart. Product ID:", productId);
}

const cartButton = document.querySelectorAll(".btn-2");
const popup = document.getElementById("popup");

cartButton.forEach((button, index) => {
  const productId = index + 1;

  button.onclick = function () {
    if (button.textContent === "Add to Cart") {
      addToCart(productId);
      button.textContent = "Remove";
      button.classList.add("remove");
      popup.classList.remove("hidden");

      setTimeout(() => {
        popup.classList.add("hidden");
      }, 1000); 
    } else {
      removeFromCart(productId);
      button.textContent = "Add to Cart";
      button.classList.remove("remove");
    }
  };
});

// Initialize cart badge on page load
document.addEventListener("DOMContentLoaded", updateCartBadge);

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const badge = document.getElementById("cartBadge");

  if (badge) {
    badge.textContent = cart.length; // Shows number of unique items (not total quantity)
  }
}

const homeText = document.getElementById("homeText");

homeText.addEventListener("click", function() {
  window.location.href = "index.html";
});

// const cartButton = document.querySelectorAll(".btn-2");
// const popupBtn = document.getElementById(".popup");

// cartButton.addEventListener("click", function(){
//   popupBtn.classList.remove("hidden");
// })