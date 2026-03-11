// Asegúrate de importar esto al inicio de main.js
import { aiService } from './ai-service.js';
import voiceAssistant from './voice-logic.js';
console.log("IA de FincApp lista para Salomon:", aiService);


// --- PROTECCIÓN DE RUTA ---
const loggedIn = localStorage.getItem('isLoggedIn');
if (!loggedIn && !window.location.href.includes('login.html')) {
    alert("Por favor, inicia sesión primero 🐮");
    window.location.href = 'login.html'; 
}

// --- 1. LÓGICA GLOBAL (Sidebar y Logout) ---
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggle-btn');
    const btnLogout = document.getElementById('btn-logout');

    // Encendemos las funciones de autenticación
    initRegisterLogic(); 
    initLoginLogic();

    // A. Sidebar
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            const mainContent = document.querySelector('.main-content');
            if (mainContent) mainContent.classList.toggle('expanded');
        });
    }

    // B. Logout
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm("¿Segura que quieres salir de FincApp, Paula? 🐄")) {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('currentUser');
                window.location.reload(); 
            }
        });
    }
}); 

// --- 2. LÓGICA DE WEIGHING (Pesaje) ---
export async function initWeighingLogic() {
    const modal = document.getElementById('modal-weight');
    const btnAdd = document.getElementById('btn-add-weight');
    const closeBtn = modal?.querySelector('.close-btn');
    const form = document.getElementById('livestock-form');
    const btnVoice = document.getElementById('btn-voice-start');

    if (btnAdd) btnAdd.onclick = () => { modal.style.display = 'block'; };
    if (closeBtn) closeBtn.onclick = () => { modal.style.display = 'none'; form?.reset(); };

    if (btnVoice) {
        btnVoice.onclick = () => {
            console.log("Escuchando comandos... 🎙️");
            voiceAssistant.startListening();
        };
    }

    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();
            const animalId = document.getElementById('tag-input').value;
            const weightValue = document.getElementById('weight-input').value;
            const submitBtn = document.getElementById('submit-button');

            const originalText = submitBtn.innerText;
            submitBtn.disabled = true;
            submitBtn.innerText = "Analizando... 🧠";

            try {
                await handleLivestockUpdate(animalId, weightValue);
                modal.style.display = 'none';
                form.reset();
            } catch (error) {
                console.error("Error:", error);
                alert("Error con la IA, pero el peso se registró.");
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
            }
        };
    }
}

// --- 3. LÓGICA DE REGISTRO ---
function initRegisterLogic() {
    const formRegister = document.getElementById('form-register');
    if (formRegister) {
        formRegister.onsubmit = (e) => {
            e.preventDefault();
            const newUser = {
                id: Date.now(),
                full_name: document.getElementById('reg-fullname').value,
                email: document.getElementById('reg-email').value,
                farm_name: document.getElementById('reg-farmname').value,
                phone: document.getElementById('reg-phone').value,
                role: document.getElementById('reg-role').value,
                password: document.getElementById('reg-password').value,
                created_at: new Date().toISOString()
            };
            fincAppData.users.push(newUser);
            saveToLocalStorage(); 
            alert(`¡Bienvenido ${newUser.full_name}! Cuenta creada.`);
            formRegister.reset();
        };
    }
}

// --- 4. LÓGICA DE LOGIN ---
function initLoginLogic() {
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.onsubmit = (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('login-email').value;
            const passInput = document.getElementById('login-password').value;

            const userFound = fincAppData.users.find(u => u.email === emailInput && u.password === passInput);

            if (userFound) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', JSON.stringify(userFound));
                alert(`¡Bienvenido de nuevo, ${userFound.full_name}! 🐄`);
                window.location.href = 'index.html'; 
            } else {
                alert("Correo o contraseña incorrectos. ❌");
            }
        };
    }
}

// --- LÓGICA PARA MOSTRAR EL NOMBRE DEL USUARIO ---
export function loadDashboardLogic() {
    // 1. Buscamos los elementos en el HTML (los que tienen los IDs que pusimos)
    const userDisplay = document.getElementById('user-display-name');
    const farmDisplay = document.getElementById('farm-display-title');

    // 2. Traemos al usuario actual del LocalStorage
    const userData = JSON.parse(localStorage.getItem('currentUser'));

    // 3. Verificamos si realmente hay alguien logueado
    if (userData) {
        console.log("Cargando datos de:", userData.full_name); // Para que veas en F12 que funciona
        
        // Ponemos el nombre del usuario donde decía "Admin"
        if (userDisplay) {
            userDisplay.innerText = userData.full_name;
        }

        // Ponemos el nombre de la finca en el título grande
        if (farmDisplay) {
            farmDisplay.innerText = `${userData.farm_name} - Dashboard 🚜`;
        }
    } else {
        console.log("No se encontró usuario en la sesión. 😶");
    }
}

// --- LÓGICA DE SETTINGS (Configuración del Perfil) ---
export function initSettingsLogic() {
    const inputName = document.getElementById('edit-fullname');
    const inputFarm = document.getElementById('edit-farmname');
    const btnSave = document.getElementById('btn-save-settings');

    // 1. Cargamos los datos actuales para que Salomon vea qué tiene escrito
    const userData = JSON.parse(localStorage.getItem('currentUser'));
    
    if (userData) {
        if (inputName) inputName.value = userData.full_name || "";
        if (inputFarm) inputFarm.value = userData.farm_name || "";
    }

    // 2. Al hacer clic en "Save Changes"
    if (btnSave) {
        btnSave.onclick = () => {
            const newName = inputName.value.trim();
            const newFarm = inputFarm.value.trim();

            if (newName === "" || newFarm === "") {
                alert("Paula, por favor no dejes campos vacíos 🐮");
                return;
            }

            // A. Actualizamos el usuario de la sesión actual
            userData.full_name = newName;
            userData.farm_name = newFarm;
            localStorage.setItem('currentUser', JSON.stringify(userData));

            // B. Actualizamos también en la lista global de usuarios (fincAppData)
            const userIndex = fincAppData.users.findIndex(u => u.email === userData.email);
            if (userIndex !== -1) {
                fincAppData.users[userIndex].full_name = newName;
                fincAppData.users[userIndex].farm_name = newFarm;
            }

            // C. Guardamos en el "baúl" (LocalStorage)
            saveToLocalStorage();

            alert("¡Información actualizada con éxito! ✨");
            
            // Recargamos para que el nombre cambie en toda la App inmediatamente
            window.location.reload(); 
        };
    }
}