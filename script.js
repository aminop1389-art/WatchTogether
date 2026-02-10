// ارسال پیام چت
function sendMessage() {
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("messages");
  if (input.value.trim() === "") return;

  const div = document.createElement("div");
  div.textContent = input.value;
  messages.appendChild(div);
  input.value = "";
  messages.scrollTop = messages.scrollHeight;
}

// ارسال با Enter
document.getElementById("chatInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") sendMessage();
});

// آپلود ویدیو
const fileInput = document.getElementById("fileInput");
const video = document.getElementById("video");

fileInput.addEventListener("change", function() {
  const file = this.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  video.src = url;
  video.play();
});

// افکت ریاکشن
function sendReactionEffect(emoji) {
  const container = document.getElementById("floating-reactions");
  const span = document.createElement("span");
  span.innerText = emoji;
  span.classList.add("floating-reaction");

  const scale = (Math.random() * 0.7 + 0.8).toFixed(2);
  span.style.setProperty('--scale', scale);

  const xOffset = Math.random() * 50;
  span.style.left = `${xOffset}px`;

  container.appendChild(span);

  span.addEventListener('animationend', () => {
    span.remove();
  });
}

// استیکر پنل
const stickerBtn = document.getElementById('openSticker');
const stickerPanel = document.getElementById('sticker-panel');

stickerBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  stickerPanel.style.display = stickerPanel.style.display === 'flex' ? 'none' : 'flex';
});

// بستن استیکر پنل وقتی روی چت کلیک شد
const chatContainer = document.getElementById('chatContainer');
chatContainer.addEventListener('click', () => {
  stickerPanel.style.display = 'none';
});

// چت فول‌اسکرین با کلیک روی چت
const closeChatBtn = document.getElementById('closeChat');
chatContainer.addEventListener('click', (e) => {
  if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') {
    chatContainer.classList.add('fullscreen-chat');
  }
});

// دکمه بستن چت فول‌اسکرین
closeChatBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  chatContainer.classList.remove('fullscreen-chat');
});
