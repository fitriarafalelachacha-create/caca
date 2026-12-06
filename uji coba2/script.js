
// Mengambil semua menu navigasi
const navLinks = document.querySelectorAll(".main-nav a");

// Memberikan efek menu aktif saat diklik
navLinks.forEach(link => {
    link.addEventListener("click", function() {

        // Menghapus class active dari semua menu
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        // Menambahkan class active pada menu yang diklik
        this.classList.add("active");
    });
});

// Mengambil elemen form
const form = document.querySelector("form");

// Menampilkan pesan ketika form dikirim
form.addEventListener("submit", function(event) {

    // Mencegah halaman melakukan reload
    event.preventDefault();

    // Mengambil nama dari input
    const nama = document.getElementById("name").value;

    // Menampilkan pesan
    alert("Halo " + nama + "! Terima kasih sudah berkenalan.");

    // Mengosongkan form
    form.reset();
});

// Efek scroll pada header
window.addEventListener("scroll", function() {

    const header = document.querySelector(".main-header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
    } else {
        header.style.boxShadow = "none";
    }

});