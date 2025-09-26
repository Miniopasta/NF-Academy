// controller.js
let data = require('./data.js');

// 🔹 Menampilkan data
function lihatData() {
  console.log("===== Daftar Data =====");
  data.map((item, index) => {
    console.log(
      `${index + 1}. Nama: ${item.nama}, Umur: ${item.umur}, Alamat: ${item.alamat}, Email: ${item.email}`
    );
  });
}

// 🔹 Menambah data (dengan push)
function tambahData(nama, umur, alamat, email) {
  data.push({ nama, umur, alamat, email });
  console.log(`Data ${nama} berhasil ditambahkan!`);
}

// 🔹 Menghapus data (berdasarkan index)
function hapusData(index) {
  if (index >= 0 && index < data.length) {
    let removed = data.splice(index, 1);
    console.log(`Data ${removed[0].nama} berhasil dihapus!`);
  } else {
    console.log("Index tidak valid!");
  }
}

// 🔹 Contoh penggunaan
lihatData();
tambahData("Kevin", 26, "Palembang", "kevin@mail.com");
tambahData("Lina", 23, "Pontianak", "lina@mail.com");
lihatData();
hapusData(2); // hapus data ke-3
lihatData();
