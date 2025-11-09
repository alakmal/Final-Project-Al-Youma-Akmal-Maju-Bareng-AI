const form = document.getElementById("form");
const input = document.getElementById("link");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const prompt = input.value.trim();

  function isValidUrl(string) {
    try {
      // Mencoba membuat objek URL
      new URL(string);
      // Jika berhasil (tidak melempar error), maka URL valid
      return true;
    } catch (error) {
      // Jika gagal (melempar error), maka URL tidak valid
      return false;
    }
  }

  if (!prompt) {
    alert("Mohon Maaf Input tidak boleh kosong!");
    return;
  } else if (isValidUrl(prompt)) {
    alert("Mohon Maaf Tidak bisa membaca link eksternal ");
    return;
  } else {
    sessionStorage.setItem("prompt", prompt);
    window.location.href = "/chat.html";
  }
});
