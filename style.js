// Menunggu seluruh DOM selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    
    // === LOGIKA UNTUK HALAMAN FORM INPUT (index.html) ===
    const formLayanan = document.getElementById("layananForm");
    
    if (formLayanan) {
        formLayanan.addEventListener("submit", function (e) {
            e.preventDefault(); // Mencegah reload halaman saat submit

            // Mengambil nilai input dari form
            const nama = document.getElementById("nama").value;
            const nim = document.getElementById("nim").value;
            const jenisLayanan = document.getElementById("jenisLayanan").value;
            const keterangan = document.getElementById("keterangan").value;

            // Membuat objek data baru
            const dataBaru = { nama, nim, jenisLayanan, keterangan };

            // Mengambil data lama dari localStorage (jika ada), atau set jadi array kosong
            let daftarData = JSON.parse(localStorage.getItem("daftarData")) || [];

            // Memasukkan data baru ke dalam array
            daftarData.push(dataBaru);

            // Menyimpan kembali array data ke localStorage
            localStorage.setItem("daftarData", JSON.stringify(daftarData));

            // Reset form input setelah berhasil disimpan
            formLayanan.reset();

            // Berikan feedback ringkas dan arahkan ke halaman tabel
            alert("Data berhasil disimpan!");
            window.location.href = "data.html";
        });
    }

    // === LOGIKA UNTUK HALAMAN TABEL DATA (data.html) ===
    const tabelBody = document.querySelector("#dataTabel tbody");

    if (tabelBody) {
        // Fungsi untuk me-render data ke dalam tabel HTML
        function tampilkanData() {
            let daftarData = JSON.parse(localStorage.getItem("daftarData")) || [];
            tabelBody.innerHTML = ""; // Kosongkan isi tabel awal

            if (daftarData.length === 0) {
                tabelBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: #999;">Belum ada data pengajuan.</td></tr>`;
                return;
            }

            // Looping data untuk dimasukkan ke baris tabel (tr)
            daftarData.forEach((item, index) => {
                const row = document.createElement("tr");
                row.setAttribute("data-index", index);
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td class="cell-nama">${item.nama}</td>
                    <td class="cell-nim">${item.nim}</td>
                    <td class="cell-jenisLayanan">${item.jenisLayanan}</td>
                    <td class="cell-keterangan">${item.keterangan}</td>
        
                `;
                tabelBody.appendChild(row);
            });
        }

        // Jalankan fungsi tampilkanData saat halaman data.html dimuat
        tampilkanData();
    }
});