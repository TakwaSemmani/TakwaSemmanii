document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Stop form from submitting

    let emailInput = document.getElementById("email");
    let emailError = document.getElementById("emailError");
    let emailValue = emailInput.value.trim();

    emailError.textContent = "";

    if (emailValue === "") {
      emailError.textContent = "Email is required.";
      return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailValue.match(emailPattern)) {
      emailError.textContent = "Please enter a valid email address.";
      return;
    }

    alert("Login successful!  Welcome to google.com .");
    window.location.href = "searchingPage.html";
  });
