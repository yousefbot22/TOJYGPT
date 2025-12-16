/* ===============================
   TOJYGPT - Frontend Script
================================ */

// ====== CONFIG ======
const API_URL = "http://localhost:3000"; // غيره لو رفعت السيرفر
let TOKEN = localStorage.getItem("token");

// ====== ELEMENTS ======
const chatBox = document.getElementById("chat");
const msgInput = document.getElementById("msg");

// ===============================
// AUTH (Register / Login)
// ===============================
async function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  if (res.ok) {
    alert("✅ تم التسجيل، سجل دخولك");
  } else {
    alert("❌ خطأ في التسجيل");
  }
}

async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  if (!res.ok) {
    alert("❌ بيانات غير صحيحة");
    return;
  }

  const data = await res.json();
  TOKEN = data.token;
  localStorage.setItem("token", TOKEN);

  document.getElementById("loginBox").style.display = "none";
}

// ===============================
// CHAT
// ===============================
function addMessage(role, text) {
  const div = document.createElement("div");
  div.className = role;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function send() {
  const text = msgInput.value.trim();
  if (!text) return;

  addMessage("user", text);
  msgInput.value = "";

  const loading = document.createElement("div");
  loading.className = "bot";
  loading.textContent = "يكتب...";
  chatBox.appendChild(loading);

  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": TOKEN
    },
    body: JSON.stringify({ message: text })
  });

  const data = await res.json();
  loading.textContent = data.reply;

  speak(data.reply); // 🔊 نطق الرد
}

// ===============================
// DARK / LIGHT MODE
// ===============================
function toggleTheme() {
  document.body.classList.toggle("light");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
}

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

// ===============================
// VOICE (Speech)
// ===============================

// 🔊 Text To Speech
function speak(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-EG";
  speechSynthesis.speak(u);
}

// 🎤 Speech To Text
let rec;
if ("webkitSpeechRecognition" in window) {
  rec = new webkitSpeechRecognition();
  rec.lang = "ar-EG";
  rec.onresult = e => {
    msgInput.value = e.results[0][0].transcript;
  };
}

function startVoice() {
  if (rec) rec.start();
}

// ===============================
// PDF EXPORT
// ===============================
function exportPDF() {
  window.open(`${API_URL}/chat/pdf`, "_blank");
}

// ===============================
// AUTO LOGIN CHECK
// ===============================
if (TOKEN) {
  document.getElementById("loginBox").style.display = "none";
}
