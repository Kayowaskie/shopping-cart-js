// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  
  // Select all buttons and cart elements
  const increaseBtns = document.querySelectorAll(".btn-increase");
  const decreaseBtns = document.querySelectorAll(".btn-decrease");
  const deleteBtns = document.querySelectorAll(".btn-delete");
  const likeBtns = document.querySelectorAll(".btn-like");
  const totalPriceElement = document.querySelector("#total-price");

  // Function to update the total price
  function updateTotal() {
    let total = 0;
    const cartItems = document.querySelectorAll(".cart-item");
    cartItems.forEach(item => {
      const price = parseFloat(item.querySelector(".item-price").textContent);
      const quantity = parseInt(item.querySelector(".item-quantity").textContent);
      total += price * quantity;
    });
    totalPriceElement.textContent = total.toFixed(2); // format to 2 decimals
  }

  // Increase quantity
  increaseBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const quantityElement = btn.closest(".cart-item").querySelector(".item-quantity");
      quantityElement.textContent = parseInt(quantityElement.textContent) + 1;
      updateTotal();
    });
  });

  // Decrease quantity
  decreaseBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const quantityElement = btn.closest(".cart-item").querySelector(".item-quantity");
      if (parseInt(quantityElement.textContent) > 1) {
        quantityElement.textContent = parseInt(quantityElement.textContent) - 1;
        updateTotal();
      }
    });
  });

  // Delete item
  deleteBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const cartItem = btn.closest(".cart-item");
      cartItem.remove();
      updateTotal();
    });
  });

  // Like item (toggle heart color)
  likeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("liked"); // add/remove CSS class to change color
    });
  });

  // Initial total calculation
  updateTotal();
});
