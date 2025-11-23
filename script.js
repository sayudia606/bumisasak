// Menunggu halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    
    // Ambil elemen tombol hamburger dan menu list
    const menuToggle = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');

    // Ketika tombol hamburger diklik
    menuToggle.addEventListener('click', function() {
        // Tambahkan/Hapus class 'active' pada menu
        navList.classList.toggle('active');
    });

    // Tambahan: Efek smooth scroll saat link diklik
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            
            // Tutup menu mobile jika link sudah diklik
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        });
    });
});