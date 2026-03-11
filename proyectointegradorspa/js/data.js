// js/data.js

// 1. Definimos los datos iniciales por si el LocalStorage está vacío
const initialData = {
    users: [],           // Para la tabla 'users'
    bovines: [           // Para la tabla 'animals'
        { id: 1, tag_number: "Lola", breed: "Holstein", gender: "Female", weight: 450, status: "healthy" }
    ],
    weight_logs: [],     // Para la tabla 'weight_logs'
    health_records: []   // Para la tabla 'health_records'
};

// 2. Cargamos lo que ya exista en el navegador o usamos lo inicial
// Esto es el LOCALSTORAGE:
let fincAppData = JSON.parse(localStorage.getItem('fincApp_data')) || initialData;

// 3. Función para guardar CUALQUIER cambio en el "baúl" del navegador
function saveToLocalStorage() {
    localStorage.setItem('fincApp_data', JSON.stringify(fincAppData));
}

// 4. (Opcional) Guardar el usuario que tiene la sesión abierta
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;