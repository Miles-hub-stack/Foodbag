function renderCart() {
  // Step 1: Get cart from localStorage
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartList = document.querySelector(".cart-list");

  // Step 2: Clear the cart list (remove old items)
  cartList.innerHTML = "";

  // Step 3: Check if cart is empty
  if (cart.length === 0) {
    cartList.innerHTML =
      '<p style="text-align: center; padding: 20px;">Your cart is empty</p>';
    updateCartTotal(); // Call this to clear the total
    return;
  }

  // Step 4: Loop through each item in cart
  cart.forEach((item) => {
    // Calculate total price for this item
    const itemTotal = item.price * item.quantity;

    // Create HTML for each cart item
    const cartItemHTML = `
      <div class="food-container" data-product-id="${item.id}">
        <div class="rectangle">
          <span class="remove-btn" style="font-size: 32px; cursor: pointer;">&times;</span>
          <img src="${item.image}" alt="${item.name}" width="133" height="75" />
          <div class="num">
            <p class="message-2">${item.name}</p>
            <div class="num-items">
              <button class="qty-increase">+</button>
              <button class="qty-display" disabled>${item.quantity}</button>
              <button class="qty-decrease">-</button>
            </div>
          </div>
        </div>
        <p class="amount">&#35;${itemTotal.toLocaleString()}</p>
      </div>
    `;

    // Add the HTML to the cart list
    cartList.innerHTML += cartItemHTML;
  });

  // Step 5: Attach event listeners to buttons
  attachCartEventListeners();

  // Step 6: Update total and item count
  updateCartTotal();
}

function attachCartEventListeners() {
  // Remove button listeners
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.onclick = function () {
      const productId = parseInt(
        this.closest(".food-container").dataset.productId,
      );
      removeFromCart(productId);
      renderCart(); // Re-render cart
    };
  });

  // Increase quantity button
  document.querySelectorAll(".qty-increase").forEach((btn) => {
    btn.onclick = function () {
      const productId = parseInt(
        this.closest(".food-container").dataset.productId,
      );
      updateQuantity(productId, 1); // +1
      renderCart();
    };
  });

  // Decrease quantity button
  document.querySelectorAll(".qty-decrease").forEach((btn) => {
    btn.onclick = function () {
      const productId = parseInt(
        this.closest(".food-container").dataset.productId,
      );
      updateQuantity(productId, -1); // -1
      renderCart();
    };
  });
}

function removeFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  console.log("Removed from cart. Product ID:", productId);
}

function updateCartTotal() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if cart is empty
  if (cart.length === 0) {
    // Hide total if cart is empty
    const totalDiv = document.querySelector(".total");
    totalDiv.innerHTML = "";

    // Update item count
    const itemsDisplay = document.querySelector(".items");
    itemsDisplay.innerHTML = `<p>0 items</p><p>Remove all</p>`;
  } else {
    // Cart has items - show total
    let total = 0;
    cart.forEach((item) => {
      total += item.price * item.quantity;
    });

    // Update total display
    const totalDiv = document.querySelector(".total");
    totalDiv.innerHTML = `<p>Total</p><p style="color: black">&#35;${total.toLocaleString()}</p>`;

    // Update item count at top
    const itemsDisplay = document.querySelector(".items");
    itemsDisplay.innerHTML = `<p>${cart.length} items</p><p>Remove all</p>`;
  }

  // Update cart badge
  updateCartBadge();
}

// Initialize cart when page loads
document.addEventListener("DOMContentLoaded", renderCart);

function updateQuantity(productId, change) {
  // Step 1: Get cart from localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Step 2: Find the product in cart
  const item = cart.find((item) => item.id === productId);

  if (!item) return; // Exit if product not found

  // Step 3: Update quantity
  item.quantity += change; // Add or subtract the change (+1 or -1)

  // Step 4: If quantity reaches 0 or below, remove the item
  if (item.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  // Step 5: Save updated cart back to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  console.log("Updated quantity for product:", productId);
}

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const badge = document.getElementById("cartBadge");

  if (badge) {
    badge.textContent = cart.length; // Shows number of unique items (not total quantity)
  }
}

const checkoutBtn = document.getElementById("checkoutBtn");
const popup2 = document.getElementById("popup2");

checkoutBtn.addEventListener("click", function () {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    popup2.classList.remove("hidden2");

    setTimeout(() => {
      popup2.classList.add("hidden2");
    }, 1000);
  } else {
    window.location.href = "payment.html";
  }
});

const homeText2 = document.getElementById("homeText2");

homeText2.addEventListener("click", function() {
  window.location.href = "index.html";
});
