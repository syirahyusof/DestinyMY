// ===== DARK/LIGHT MODE =====
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// ===== DIGITAL CLOCK =====
function updateClock() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const time = now.toLocaleTimeString();
  const date = now.toLocaleDateString(undefined, options);
  document.getElementById('clock').textContent = `${date} ${time}`;
}
setInterval(updateClock, 1000);
updateClock();

// ===== ACCORDION =====
const accordions = document.querySelectorAll('.accordion');
accordions.forEach(acc => {
  acc.addEventListener('click', function() {
    this.classList.toggle('active');
    const panel = this.nextElementSibling;
    if(panel.style.maxHeight){
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

// ===== ALERT EXAMPLE =====
function showAlert(message) {
  const alertBox = document.createElement('div');
  alertBox.textContent = message;
  alertBox.style.position = 'fixed';
  alertBox.style.top = '10px';
  alertBox.style.right = '10px';
  alertBox.style.background = '#007bff';
  alertBox.style.color = '#fff';
  alertBox.style.padding = '1rem';
  alertBox.style.borderRadius = '10px';
  alertBox.style.zIndex = '10000';
  document.body.appendChild(alertBox);
  setTimeout(() => alertBox.remove(), 3000);
}

// ===== VIDEO MODAL =====
function openVideoModal(src) {
  const modal = document.createElement('div');
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100vw';
  modal.style.height = '100vh';
  modal.style.background = 'rgba(0,0,0,0.8)';
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.zIndex = '10000';
  modal.innerHTML = `
    <video src="${src}" controls autoplay style="max-width:90%; max-height:90%; border-radius:15px;"></video>
  `;
  modal.addEventListener('click', () => modal.remove());
  document.body.appendChild(modal);
}

/* ===== LOGIN FUNCTION ===== */
function loginUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("Please fill in all fields");
    return;
  }

  // Simpan login status
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("username", username);

  alert("Login successful!");
  window.location.href = "index.html";
}

/* ===== CHECK LOGIN STATUS ===== */
document.addEventListener("DOMContentLoaded", () => {
  const loginLink = document.getElementById("loginLink");

  if (localStorage.getItem("loggedIn") === "true") {
    if (loginLink) {
      loginLink.innerText = "Logout";
      loginLink.href = "#";
      loginLink.onclick = () => {
        localStorage.clear();
        location.reload();
      };
    }
  }
});

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    answer.style.display =
      answer.style.display === "block" ? "none" : "block";
  });
});

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll(".accordion").forEach(item => {
  item.addEventListener("click", () => {
    const panel = item.nextElementSibling;
    panel.style.display =
      panel.style.display === "block" ? "none" : "block";
  });
});

/* ===== CLOCK + DAY & DATE ===== */
function updateClock() {
  const now = new Date();

  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const dayName = days[now.getDay()];

  const date = now.toLocaleDateString("en-MY", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const time = now.toLocaleTimeString();

  document.getElementById("dayDate").textContent = `${dayName}, ${date}`;
  document.getElementById("clock").textContent = time;
}

setInterval(updateClock, 1000);
updateClock();

/* ===== LOGIN STATUS ===== */
document.addEventListener("DOMContentLoaded", () => {
  const loginLink = document.getElementById("loginLink");

  if (localStorage.getItem("loggedIn") === "true") {
    loginLink.textContent = "Logout";
    loginLink.href = "#";
    loginLink.onclick = () => {
      localStorage.clear();
      location.reload();
    };
  }
});
