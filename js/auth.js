// ================= REGISTER =================
function registerUser(event) {
    event.preventDefault();
    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value.trim();
    if (!name || !email || !password) {
        alert("Semua field wajib diisi!");
        return;
    }
    const user = {
        name: name,
        email: email,
        password: password
    };
    localStorage.setItem("harvestUser", JSON.stringify(user));
    alert("Registrasi berhasil! Silakan login.");
    // ARAHKAN KE LOGIN
    window.location.href = "login.html";
}
// ================= LOGIN =================
function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();
    const savedUser = JSON.parse(localStorage.getItem("harvestUser"));
    if (!savedUser) {
        alert("Akun belum terdaftar!");
        return;
    }
    if (email === savedUser.email && password === savedUser.password) {
        localStorage.setItem("isLogin", "true");

        // ARAHKAN KE HOME
        window.location.href = "home.html";
    } else {
        alert("Email atau password salah!");
    }
}
        


