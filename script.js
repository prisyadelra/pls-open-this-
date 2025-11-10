// **!!! GANTI TANGGAL INI DENGAN TANGGAL LAHIR TEMANMU (FORMAT: YYYY-MM-DD) !!!**
const TANGGAL_LAHIR_BENAR = "2006-11-11"; 

function cekTanggalLahir() {
    // 1. Ambil input dari pengguna
    const inputTanggal = document.getElementById('tanggalLahirInput').value;
    
    // 2. Ambil elemen-elemen yang perlu diubah
    const judulH1 = document.querySelector('h1'); // Ambil elemen H1
    const kejutanSection = document.getElementById('kejutan-section');
    const inputSection = document.getElementById('input-section');
    const pesanError = document.getElementById('pesan-error');
    const lagu = document.getElementById('laguBGM');

    // 3. Logika Perbandingan
    if (inputTanggal === TANGGAL_LAHIR_BENAR) {
        // Jika Tanggal Benar:
        
        // --- TAMBAHAN KODE DI SINI: UBAH JUDUL H1 ---
        judulH1.innerHTML = '🎉 azekkk, suprisss xixixi 🎁';
        judulH1.style.color = '#FF69B4'; // Ubah warna judul menjadi pink cerah
        // ------------------------------------------

        // Sembunyikan input dan error
        inputSection.style.display = 'none';
        pesanError.style.display = 'none';

        // Tampilkan Kejutan
        kejutanSection.style.display = 'block';

        // Putar Lagu
        lagu.play().catch(error => {
            console.log("Autoplay Gagal: " + error);
        });

    } else {
        // Jika Tanggal Salah:
        
        // Kembalikan judul ke awal jika sudah pernah diubah (JAGA-JAGA)
        judulH1.innerHTML = '✨ tanggal berapa siee ✨'; // Ganti dengan judul awal kamu
        judulH1.style.color = '#87CEEB'; // Kembalikan warna ke Sky Blue

        kejutanSection.style.display = 'none';
        pesanError.style.display = 'block';
        
        // Hentikan lagu jika sedang terputar
        lagu.pause();
        lagu.currentTime = 0; 
    }
}