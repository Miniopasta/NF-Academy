document.addEventListener('DOMContentLoaded', function(){
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();

      const user = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value.trim();

      if (!user || !pass) {
        alert('Isi username & password terlebih dahulu.');
        return;
      }

      // cek username & password sederhana
      if (user === "admin" && pass === "12345") {
        alert("Login berhasil! Selamat datang, " + user);
        window.location.href = "home.html"; // redirect ke home
      } else {
        alert("Username atau password salah!");
      }
    });
  }
});
