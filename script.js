
let dataJadwal = [
    {
        hari: "Senin",
        waktu: "08.00 - 10.30",
        matkul: "Pemrograman Web",
        dosen: "Dosen A",
        ruangan: "Lab 1"
    },
    {
        hari: "Selasa",
        waktu: "10.00 - 12.30",
        matkul: "Basis Data",
        dosen: "Dosen B",
        ruangan: "Ruang 202"
    },
    {
        hari: "Rabu",
        waktu: "08.00 - 10.30",
        matkul: "Kecerdasan Buatan",
        dosen: "Dosen C",
        ruangan: "Lab 2"
    },
    {
        hari: "Kamis",
        waktu: "13.00 - 15.30",
        matkul: "Sistem Operasi",
        dosen: "Dosen D",
        ruangan: "Ruang 301"
    },
    {
        hari: "Jumat",
        waktu: "08.00 - 10.30",
        matkul: "Jaringan Komputer",
        dosen: "Dosen E",
        ruangan: "Lab 3"
    }
];

function tampilkanJadwal() {
    const tabel = document.getElementById("jadwal");

    tabel.innerHTML = "";

    dataJadwal.forEach((item, index) => {
        tabel.innerHTML += `
            <tr>
                <td>${item.hari}</td>
                <td>${item.waktu}</td>
                <td>${item.matkul}</td>
                <td>${item.dosen}</td>
                <td>${item.ruangan}</td>
                <td>
                    <button class="hapus"
                    onclick="hapusJadwal(${index})">
                    Hapus
                    </button>
                </td>
            </tr>
        `;
    });
}

function tambahJadwal() {
    const hari = document.getElementById("hari").value.trim();
    const waktu = document.getElementById("waktu").value.trim();
    const matkul = document.getElementById("matkul").value.trim();
    const dosen = document.getElementById("dosen").value.trim();
    const ruangan = document.getElementById("ruangan").value.trim();

    if (!hari || !waktu || !matkul || !dosen || !ruangan) {
        alert("Silakan isi semua data jadwal!");
        return;
    }

    dataJadwal.push({
        hari,
        waktu,
        matkul,
        dosen,
        ruangan
    });

    tampilkanJadwal();

    document.getElementById("hari").value = "";
    document.getElementById("waktu").value = "";
    document.getElementById("matkul").value = "";
    document.getElementById("dosen").value = "";
    document.getElementById("ruangan").value = "";

    alert("Jadwal berhasil ditambahkan!");
}

function hapusJadwal(index) {
    if (confirm("Apakah kamu yakin ingin menghapus jadwal ini?")) {
        dataJadwal.splice(index, 1);
        tampilkanJadwal();

        alert("Jadwal berhasil dihapus!");
    }
}

tampilkanJadwal();
