function addToCart(name, price, img) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push({name, price, img});
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(name + " added to cart!");
    }
function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: name, price: price, img: img });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart ✅");
}
function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: name, price: price, img: img });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart ✅");
}
function toggleMenu() {
  document.getElementById("nav-links").classList.toggle("active");
}
  function toggleMenu() {
    document.querySelector("nav ul").classList.toggle("active");
  }
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


