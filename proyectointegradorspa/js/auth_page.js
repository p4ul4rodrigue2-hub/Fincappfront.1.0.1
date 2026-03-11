document.addEventListener('DOMContentLoaded', () => {
    const formLogin = document.getElementById('form-login');
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    const btnToRegister = document.getElementById('btn-to-register');
    const btnToLogin = document.getElementById('btn-to-login');

    // 1. Lógica para cambiar entre Login y Registro
    if (btnToRegister) {
        btnToRegister.onclick = () => {
            loginBox.style.display = 'none';
            registerBox.style.display = 'block';
        };
    }

    if (btnToLogin) {
        btnToLogin.onclick = () => {
            registerBox.style.display = 'none';
            loginBox.style.display = 'block';
        };
    }

    // 2. Lógica del Submit del Login
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Guardamos la "llave" para la SPA
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', 'Admin FincApp');

            // Redireccionamos al index (SPA)
            window.location.href = 'index.html';
        });
    }
});