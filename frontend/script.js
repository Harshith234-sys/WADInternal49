
function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    let date = new Date();
    date.setTime(date.getTime() + (days*24*60*60*1000));
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = `${name}=${value || ""}${expires}; path=/`;
}
function getCookie(name) {
  let nameEQ = name + "=";
  let ca = document.cookie.split(';');
  for (let c of ca) {
    c = c.trim();
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
  }
  return null;
}

function validateRegister() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (!username || !password) {
    alert("All fields are required!");
    return false;
  }
  if (password !== confirm) {
    alert("Passwords do not match!");
    return false;
  }
  setCookie(`user_${username}`, password, 1);

  alert("Registered with cookies! Now login.");
  window.location.href = "login.html";
  return false;
}
function validateLogin() {
  const username = document.getElementById("loginUser").value;
  const password = document.getElementById("loginPass").value;

  if (!username || !password) {
    alert("All fields are required!");
    return false;
  }
  const savedPass = getCookie(`user_${username}`);
  if (password !== savedPass) {
    alert("Invalid credentials!");
    return false;
  }
  setCookie("activeUser", username, 1);

  alert("Login successful (cookies)!");
  window.location.href = "index.html";
  return false;
}
function addToCart(item) {
  const username = getCookie("activeUser");
  if (!username) {
    alert("Please login first!");
    return;
  }
  let cart = JSON.parse(getCookie(`cart_${username}`) || "[]");
  cart.push(item);
  setCookie(`cart_${username}`, JSON.stringify(cart), 1);
  alert(item + " added!");
}
function loadCart() {
  const username = getCookie("activeUser");
  if (!username) {
    alert("No user logged in!");
    return;
  }
  let cart = JSON.parse(getCookie(`cart_${username}`) || "[]");
  const list = document.getElementById("cartItems");
  if (list) {
    list.innerHTML = "";
    cart.forEach(i => {
      const li = document.createElement("li");
      li.textContent = i;
      list.appendChild(li);
    });
  }
}
function clearCart() {
  const username = getCookie("activeUser");
  if (!username) return;
  setCookie(`cart_${username}`, "[]", 1);
  loadCart();
}
window.onload = () => {
  if (document.getElementById("cartItems")) loadCart();
};
