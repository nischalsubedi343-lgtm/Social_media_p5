console.log("Chat frontend loaded ✔");

// DOM Elements
const msgInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const typingIndicator = document.getElementById("typingIndicator");
const fileBtn = document.getElementById("fileBtn");
const fileInput = document.getElementById("fileInput");
const fileGallery = document.getElementById("fileGallery");

// TEMP username (later from backend)
let username = "User" + Math.floor(Math.random() * 1000);

// Send message function
function sendMessage() {
  const text = msgInput.value.trim();
  if (!text) return;

  const div = document.createElement("div");
  div.classList.add("message", "mine");
  div.textContent = text;

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;

  msgInput.value = "";
}

// Typing indicator simulation
msgInput.addEventListener("input", () => {
  typingIndicator.style.display = "block";

  setTimeout(() => {
    typingIndicator.style.display = "none";
  }, 1200);
});

// Send on button click
sendBtn.addEventListener("click", sendMessage);

// Send on Enter key
msgInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

// File upload preview
fileBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    if (file.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = reader.result;
      fileGallery.appendChild(img);
    } else if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = reader.result;
      video.controls = true;
      fileGallery.appendChild(video);
    }
  };

  reader.readAsDataURL(file);
});
