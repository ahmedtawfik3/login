var signupForm = document.getElementById("signupForm");
var nameInput = document.getElementById("signupName");
var emailInput = document.getElementById("signupEmail");
var passwordInput = document.getElementById("signupPassword");
var msg = document.getElementById("signupMsg");

var nameRegex = /^[A-Za-z\s]{3,}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var passwordRegex = /^.{6,}$/;

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = nameInput.value.trim();
  var email = emailInput.value.trim();
  var password = passwordInput.value.trim();

  if (!nameRegex.test(name)) {
    msg.textContent = "Invalid name (at least 3 letters)";
    msg.style.color = "red";
    return;
  }

  if (!emailRegex.test(email)) {
    msg.textContent = "Invalid email format";
    msg.style.color = "red";
    return;
  }

  if (!passwordRegex.test(password)) {
    msg.textContent = "Password must be at least 6 characters";
    msg.style.color = "red";
    return;
  }

  var users = JSON.parse(localStorage.getItem("users")) || [];

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      msg.textContent = "This email is already used!";
      msg.style.color = "red";
      return;
    }
  }

  var user = { name: name, email: email, password: password };
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  msg.textContent = "Success!";
  msg.style.color = "limegreen";

  setTimeout(function () {
    window.location.href = "../html/index.html";
  }, 2000);
});
