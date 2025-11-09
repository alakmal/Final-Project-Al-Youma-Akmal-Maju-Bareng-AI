const chatMessages = document.getElementById("chat-messages");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

// Fungsi untuk menambahkan pesan ke chat
function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender);

  const contentDiv = document.createElement("div");
  contentDiv.classList.add("message-content");
  contentDiv.textContent = text;

  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);

  // Auto scroll ke bawah
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Fungsi untuk mengirim pesan ke server
async function sendMessageToServer(text) {
  try {
    const response = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            text: text,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.result) {
      addMessage(data.result, "bot");
    } else {
      throw new Error("Tidak ada response dari server");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Gagal mengirim pesan: " + error.message);
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = "Kirim";
  }
}

// Fungsi untuk handle pengiriman pesan
function handleSendMessage() {
  const text = userInput.value.trim();

  if (!text) {
    return;
  }

  // Tambahkan pesan user ke chat
  addMessage(text, "user");

  // Kosongkan input
  userInput.value = "";

  // Disable tombol kirim sementara
  sendButton.disabled = true;
  sendButton.textContent = "Mengirim...";

  // Kirim ke server
  sendMessageToServer(text);
}

// Event listener untuk tombol kirim
sendButton.addEventListener("click", handleSendMessage);

// Event listener untuk Enter key (tanpa Shift)
userInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    handleSendMessage();
  }
});

// Inisialisasi - kirim link YouTube saat halaman dimuat
window.addEventListener("DOMContentLoaded", function () {
  const prompt = sessionStorage.getItem("prompt");

  if (prompt) {
    // Hapus dari sessionStorage
    sessionStorage.removeItem("prompt");

    // Disable tombol sementara
    sendButton.disabled = true;
    sendButton.textContent = "Memproses...";

    // Kirim link YouTube ke server
    sendMessageToServer(prompt);
  } else {
    // Jika tidak ada link, redirect ke home
    window.location.href = "/";
  }
});
