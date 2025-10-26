var loginForm = document.getElementById("loginForm");
var emailInput = document.getElementById("loginEmail");
var passwordInput = document.getElementById("loginPassword");


var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var passwordRegex = /^.{6,}$/; 

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var email = emailInput.value.trim();
  var password = passwordInput.value.trim();

  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

  if (!passwordRegex.test(password)) {
    alert("Password must be at least 6 characters");
    return;
  }


  var users = JSON.parse(localStorage.getItem("users")) || [];
  var foundUser = null;


  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      foundUser = users[i];
      break;
    }
  }

  if (foundUser) {
    localStorage.setItem("user", JSON.stringify(foundUser));
    window.location.href = "../html/login.html";
  } else {
    alert("Invalid email or password!");
  }
});
