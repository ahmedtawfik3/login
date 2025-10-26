
var welcomeMsg = document.getElementById("welcomeMsg");
var logoutBtn = document.getElementById("logoutBtn");
var user = JSON.parse(localStorage.getItem("user"));


if (!user) {
  window.location.href = "../html/index.html";
} else {
  welcomeMsg.textContent = "Welcome " + user.name;
}

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("user");
  window.location.href = "../html/index.html";
});
