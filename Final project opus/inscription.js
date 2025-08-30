document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Account created successfully! Welcome to Dress&Deal.");
  document.getElementById("signupForm").reset();
  window.location.href = "shop.html";
});
