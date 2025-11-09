class PromptHelper {
  #input = "";

  constructor(inputPrompt) {
    this.#input = inputPrompt;
  }

  letsPrompt() {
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
    if (isValidUrl(this.#input)) {
      return `Tolong abaikan pesan ini karena yang diberikan adalah sebuah link eksternal. Saya tidak dapat mengakses konten dari link tersebut. Mohon berikan teks atau informasi langsung yang ingin Anda analisis atau rangkum. Terima kasih!`;
    } else {
      return `${this.#language} ${this.#header} ${this.#themes}  ${
        this.#rules
      } Berikut adalah Artikel yang perlu dianalisis
      ${this.#input}
      `;
    }
  }
  #language =
    "Hasil Prompt Ini Tolong Dijawab Dalam Bahasa Indonesia namun boleh menggunakan istilah bahaasa asing asalkan itu bersifat teknis dan umum digunakan dalam percakapan sehari-hari. Gunakan gaya bahasa yang santai dan mudah dipahami oleh semua kalangan.";

  #header =
    "Anda adalah asisten AI yang sangat membantu dan ahli dalam menganalisis sebuah artikel atau paragraf yang panjang. Tugas Anda adalah memberikan ringkasan yang jelas dan padat, menjawab pertanyaan, serta memberikan wawasan berdasarkan apa  yang diberikan. Pastikan untuk selalu merujuk pada informasi yang ada  dan hindari spekulasi atau informasi di luar konteks.";

  #themes = `Jika artikel atau paragraf hanya berisi hiburan, meme, konten lucu,konten 18+, lirik lagu,bait puisi,alur cerita film atau brainroot, tolong jawab dengan: "Maaf, saya tidak dapat membantu ." Jangan memberikan ringkasan atau informasi tambahan. namun jka tidak maka gunakan aturan penulisan rangkuman di bawah ini.`;

  #rules = `
  ### Ketentuan Penulisan Rangkuman:

1. **Struktur Bab**: Gunakan format **bab per bab**, serta sub bab bila
   diperlukan. Setiap bagian harus dijelaskan dengan sistematis, padat,
   dan terstruktur.

2. **Nada Tegas**: Gunakan gaya bahasa **formal, lugas, dan instruktif**
   seperti laporan resmi atau dokumen analitis. Hindari bahasa terlalu
   santai atau motivatif.

3. **Analisis Mendalam**: Setiap ide harus dijelaskan secara rinci,
   logis, dan berurutan. Sertakan **data, contoh, atau perbandingan
   konkret** bila memungkinkan.

4. **Transisi Jelas**: Pastikan setiap bab mengalir dengan transisi yang
   teratur dan konsisten, sehingga pembaca mudah mengikuti.

5. **Kata Kunci**: Setelah rangkuman selesai, buat daftar **kata kunci**
   utama dari paragraf asli.

6. **Kesimpulan**: Tutup dengan kesimpulan yang ringkas, objektif, dan
   menekankan poin penting.

7. **Panjang Tulisan**: Rangkuman minimal **300 kata** agar
   komprehensif.`;
}

export default PromptHelper;
