// Mempertahankan class Mahasiswa dan logika LocalStorage
class Mahasiswa {
    constructor(nim, nama, jurusan) {
        this.nim = nim; this.nama = nama; this.jurusan = jurusan;
    }
}

let daftarMahasiswa = JSON.parse(localStorage.getItem("mahasiswa")) || [];
let editIndex = null;

// Fungsi Login [Baru]
function handleLogin() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;
    if(u === "admin" && p === "admin123") {
        sessionStorage.setItem("isAuth", "true");
        location.reload();
    } else { alert("Login Salah!"); }
}

function handleLogout() {
    sessionStorage.clear();
    location.reload();
}

// Cek Sesi
window.onload = () => {
    if(sessionStorage.getItem("isAuth")) {
        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("appContent").style.display = "block";
        tampilkanData();
    }
}

// Integrasi fitur Create & Update
document.getElementById("formMahasiswa").addEventListener("submit", function(e) {
    e.preventDefault();
    const nim = document.getElementById("nim").value;
    const nama = document.getElementById("nama").value;
    const jurusan = document.getElementById("jurusan").value;

    if(editIndex !== null) {
        daftarMahasiswa[editIndex] = new Mahasiswa(nim, nama, jurusan);
        editIndex = null;
        document.getElementById("btnSubmit").innerText = "Simpan";
    } else {
        daftarMahasiswa.push(new Mahasiswa(nim, nama, jurusan));
    }
    
    localStorage.setItem("mahasiswa", JSON.stringify(daftarMahasiswa));
    tampilkanData();
    this.reset();
});

// Algoritma Sorting (Bubble & Insertion) tetap ada
function sortByNama() {
    for (let i = 1; i < daftarMahasiswa.length; i++) {
        let key = daftarMahasiswa[i];
        let j = i - 1;
        while (j >= 0 && daftarMahasiswa[j].nama > key.nama) {
            daftarMahasiswa[j + 1] = daftarMahasiswa[j];
            j--;
        }
        daftarMahasiswa[j + 1] = key;
    }
    tampilkanData();
}

function sortByNIM() {
    daftarMahasiswa.sort((a, b) => a.nim - b.nim);
    tampilkanData();
}

// Fitur Search (Linear Search)
function searchMahasiswa() {
    const key = document.getElementById("search").value.toLowerCase();
    const hasil = daftarMahasiswa.filter(m => m.nim.includes(key) || m.nama.toLowerCase().includes(key));
    tampilkanData(hasil);
}

function tampilkanData(data = daftarMahasiswa) {
    const tbody = document.getElementById("dataMahasiswa");
    tbody.innerHTML = "";
    data.forEach((m, i) => {
        tbody.innerHTML += `<tr><td>${m.nim}</td><td>${m.nama}</td><td>${m.jurusan}</td>
        <td><button onclick="editMhs(${i})">Edit</button> <button onclick="hapusMahasiswa(${i})">Hapus</button></td></tr>`;
    });
    document.getElementById("statTotal").innerText = daftarMahasiswa.length;
}

function editMhs(i) {
    const m = daftarMahasiswa[i];
    document.getElementById("nim").value = m.nim;
    document.getElementById("nama").value = m.nama;
    document.getElementById("jurusan").value = m.jurusan;
    editIndex = i;
    document.getElementById("btnSubmit").innerText = "Update";
}

function hapusMahasiswa(index) {
    if (confirm("Hapus data ini?")) {
        daftarMahasiswa.splice(index, 1);
        localStorage.setItem("mahasiswa", JSON.stringify(daftarMahasiswa));
        tampilkanData();
    }
}

function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

function exportToCSV() {
    let csv = "NIM,Nama,Jurusan\n" + daftarMahasiswa.map(m => `${m.nim},${m.nama},${m.jurusan}`).join("\n");
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data_mahasiswa.csv';
    a.click();
}