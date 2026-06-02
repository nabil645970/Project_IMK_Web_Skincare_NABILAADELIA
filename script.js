// ==========================================
// SCRIPT INTERAKSI WEB SKINCARE PINK AESTHETIC
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Efek Klik Tombol "Lihat Detail" pada Kartu Produk
    const detailButtons = document.querySelectorAll(".product-card .btn");
    
    detailButtons.forEach((button, index) => {
        button.addEventListener("click", function (e) {
            e.preventDefault();
            
            // Mengambil nama produk dari card terkait
            const card = button.closest(".product-card");
            const namaProduk = card.querySelector("h5").innerText;
            const hargaProduk = card.querySelector("p").innerText;
            
            alert(`Kamu memilih: ${namaProduk}\nHarga: ${hargaProduk}\n\nFitur ini siap dihubungkan ke halaman detail produk atau checkout!`);
        });
    });

    // 2. Fitur Interaktif Kirim Pesan di Chat Box (Footer)
    const chatInput = document.querySelector(".chat-box input");
    const chatButton = document.querySelector(".chat-box button");

    if (chatButton && chatInput) {
        // Fungsi untuk mengirim pesan
        function kirimPesan() {
            const pesan = chatInput.value.trim();
            
            if (pesan !== "") {
                alert(`Pesan terkirim: "${pesan}"\n\nTerima kasih telah menghubungi kami. Customer care kami akan membalas pesanmu segera melalui WhatsApp/Email! 💕`);
                chatInput.value = ""; // Mengosongkan input setelah dikirim
            } else {
                alert("Ups! Kolom pesan masih kosong. Ketik sesuatu dulu ya~ ✨");
            }
        }

        // Trigger saat tombol pesawat kertas diklik
        chatButton.addEventListener("click", kirimPesan);

        // Trigger saat user menekan tombol 'Enter' di keyboard
        chatInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                kirimPesan();
            }
        });
    }

    // 3. Smooth Scroll untuk Navigasi (Opsional & Estetis)
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            // Menghapus kelas active dari semua link
            navLinks.forEach(item => item.classList.remove("active"));
            // Menambahkan kelas active ke menu yang diklik
            this.classList.add("active");
        });
    });
});