
function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: name, price: price, img: img });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart ✅");
}
