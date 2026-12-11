
// ======================================
// WEBSITE PERMINTAAN MAAF SHABRINA
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // Mengambil elemen HTML
    const opening = document.getElementById("opening");
    const letterPage = document.getElementById("letterPage");
    const envelope = document.getElementById("envelope");
    const openLetter = document.getElementById("openLetter");
    const typedMessage = document.getElementById("typedMessage");
    const forgive = document.getElementById("forgive");
    const time = document.getElementById("time");
    const result = document.getElementById("result");

    // Memeriksa apakah semua elemen tersedia
    if (
        !opening || !letterPage || !envelope ||
        !openLetter || !typedMessage ||
        !forgive || !time || !result
    ) {
        console.error("Ada elemen HTML yang tidak ditemukan!");
        return;
    }

    console.log("Website Shabrina berhasil terhubung!");

    let opened = false;

    // Isi surat permintaan maaf
    const message = `Hai Shabrina Aziizah Fitri,

Sebelumnya, aku ingin mengucapkan sesuatu yang mungkin sudah seharusnya aku sampaikan sejak lama.

Aku minta maaf.

Maaf untuk setiap perkataan yang mungkin pernah menyakitimu.
Maaf untuk sikapku yang mungkin membuatmu kecewa.
Dan maaf jika selama ini aku belum bisa menjadi seseorang yang bisa mengerti perasaanmu dengan baik.

Aku tidak ingin mencari alasan atas kesalahanku. Aku sadar bahwa meminta maaf saja tidak cukup jika tidak disertai perubahan.

Aku hanya ingin kamu tahu bahwa aku benar-benar menyesal.

Aku tidak bisa memutar waktu untuk memperbaiki apa yang sudah terjadi. Namun, aku bisa belajar dari semuanya dan berusaha menjadi pribadi yang lebih baik.

Aku tidak akan memaksamu untuk langsung memaafkanku. Aku menghargai apa pun perasaan dan keputusanmu.

Terima kasih sudah meluangkan waktu untuk membaca surat ini.

Sekali lagi, maafkan aku, Shabrina.

Dari seseorang yang ingin memperbaiki kesalahannya. ❤️`;

    // Fungsi membuka surat
    function showLetter() {

        if (opened) return;

        opened = true;

        console.log("Surat berhasil dibuka!");

        envelope.classList.add("open");

        setTimeout(function () {

            opening.classList.add("hidden");
            letterPage.classList.remove("hidden");

            window.scrollTo(0, 0);

            typeText(message);

        }, 800);
    }

    // Menghubungkan tombol dengan fungsi
    openLetter.addEventListener("click", showLetter);

    // Menghubungkan amplop dengan fungsi
    envelope.addEventListener("click", showLetter);

    // Efek mengetik otomatis
    function typeText(text) {

        let index = 0;

        typedMessage.textContent = "";

        function typing() {

            if (index < text.length) {

                typedMessage.textContent += text.charAt(index);

                index++;

                setTimeout(typing, 30);
            }
        }

        typing();
    }

    // Menampilkan jawaban Shabrina
    function showResult(text) {

        result.textContent = text;

        result.classList.remove("hidden");

        result.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // Tombol memaafkan
    forgive.addEventListener("click", function () {

        showResult(
            "❤️ Terima kasih, Shabrina. Aku sangat menghargai kesempatan dan kebaikan hatimu. Aku akan berusaha membuktikan bahwa aku bisa menjadi lebih baik."
        );

        createBurst();
    });

    // Tombol masih membutuhkan waktu
    time.addEventListener("click", function () {

        showResult(
            "🤍 Tidak apa-apa, Shabrina. Aku mengerti jika kamu masih membutuhkan waktu. Aku akan menghargai perasaanmu dan tidak akan memaksamu."
        );
    });

    // Membuat animasi hati dan bunga
    function createParticle() {

        const particle = document.createElement("div");

        const symbols = ["❤️", "💕", "🌸", "🌷", "💗"];

        particle.className = "particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "vw";

        particle.style.fontSize =
            (Math.random() * 18 + 12) + "px";

        particle.style.animationDuration =
            (Math.random() * 4 + 4) + "s";

        document.getElementById("particles").appendChild(particle);

        setTimeout(function () {
            particle.remove();
        }, 8000);
    }

    // Animasi tambahan ketika dimaafkan
    function createBurst() {

        for (let i = 0; i < 20; i++) {

            setTimeout(createParticle, i * 70);
        }
    }

    // Menjalankan animasi hati
    setInterval(createParticle, 500);

});
