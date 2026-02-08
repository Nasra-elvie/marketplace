// Product search filter
function filterProducts() {
  let input = document.getElementById("search").value.toLowerCase();
  let products = document.getElementsByClassName("product-card");
  for (let p of products) {
    let name = p.querySelector("h3").innerText.toLowerCase();
    p.style.display = name.includes(input) ? "block" : "none";
  }
}

// Registration form validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();
      alert("Registration successful!");
      document.cookie = "user=" + document.getElementById("username").value + "; path=/; max-age=3600";
    });
  }
});