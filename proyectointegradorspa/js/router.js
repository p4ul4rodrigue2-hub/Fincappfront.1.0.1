import { initWeighingLogic } from './main.js';

const views = {
    dashboard: `
       <header>
    <h1 id="farm-display-title">FincApp - Dashboard</h1>
    
    <div class="user-profile">
        <span id="user-display-name">Cargando...</span>
    </div>
</header>
        <section class="inventory-overview">
            <div class="inventory-card">
                <div class="card-icon">🐄</div>
                <div class="card-info">
                    <h3>Bovines</h3>
                    <p class="total-number" id="total-bovines">0</p>
                </div>
            </div>
            <div class="inventory-card">
                <div class="card-icon">⚖️</div>
                <div class="card-info">
                    <h3>Avg. Weight</h3>
                    <p class="total-number" id="avg-weight">0.0 kg</p>
                </div>
            </div>
        </section>
        <section class="alerts-section">
            <h2 class="section-title">Health Alerts 🩺</h2>
            <div id="alerts-list"></div>
        </section>
    `,
    inventory: `
        <header>
            <h1>Livestock Inventory</h1>
            <button id="btn-add-bovine" class="btn-add">Add Bovine +</button>
        </header>

        <section class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Race</th>
                        <th>Gender</th>
                        <th>DOB</th>
                        <th>Weight (kg)</th>
                        <th>FN</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="bovine-list"></tbody>
            </table>
        </section>

        <div id="modal-bovine" class="modal">
            <div class="modal-content">
                <span class="close-btn">&times;</span>
                <h2>Add New Bovine 🐄</h2>
                <form id="form-add-bovine">
                    <div class="form-group">
                        <label>Name:</label>
                        <input type="text" id="cow-name" required placeholder="Ej. Lola">
                    </div>
                    <div class="form-group">
                        <label>Race:</label>
                        <input type="text" id="cow-race" required placeholder="Ej. Holstein">
                    </div>
                    <div class="form-group">
                        <label>Gender:</label>
                        <select id="cow-gender">
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Weight (kg):</label>
                        <input type="number" id="cow-weight" required>
                    </div>
                    <button type="submit" class="btn-save">Save Bovine</button>
                </form>
            </div>
        </div>
    `,
    health: `
        <div class="view-header">
            <h1>Historial Médico 💉</h1>
            <button id="btn-add-record" class="btn-primary">+ Nuevo Registro</button>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID Bovino</th><th>Fecha</th><th>Tratamiento</th>
                    <th>Veterinario</th><th>Próx. Dosis</th><th>Estado</th><th>Acciones</th>
                </tr>
            </thead>
            <tbody id="health-list"></tbody>
        </table>
        <div id="modal-health" class="modal">
            <div class="modal-content">
                <span class="close-btn">&times;</span>
                <h2>Registrar Tratamiento</h2>
                <form id="form-add-health">
                    <input type="text" id="health-cow" placeholder="ID del Bovino" required>
                    <input type="text" id="health-treatment" placeholder="Tratamiento / Vacuna" required>
                    <input type="text" id="health-vet" placeholder="Nombre del Veterinario" required>
                    <input type="date" id="health-next">
                    <button type="submit" class="btn-save">Guardar</button>
                </form>
            </div>
        </div>
    `,

    weighing: `
        <header>
            <h1>Weight Control & AI Diagnosis ⚖️</h1>
            <div class="header-actions">
                <button id="btn-sync-cloud" class="btn-secondary">☁️ Sync Cloud</button>
                <button id="btn-add-weight" class="btn-add">New Weighing +</button>
            </div>
        </header>

        <section class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Bovine ID</th>
                        <th>Previous (kg)</th>
                        <th>Current (kg)</th>
                        <th>Difference</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="weight-list"></tbody>
            </table>
        </section>

        <div id="modal-weight" class="modal">
            <div class="modal-content">
                <span class="close-btn">&times;</span>
                <h2>Record New Weight 🐄</h2>
                
                <form id="livestock-form"> 
                    <div class="form-group">
                        <label>Bovine (Name/ID):</label>
                        <input type="text" id="tag-input" required placeholder="Ej. Lola">
                    </div>
                    <div class="form-group">
                        <label>Previous Weight (kg):</label>
                        <input type="number" id="w-prev" required>
                    </div>
                    <div class="form-group">
                        <label>Current Weight (kg):</label>
                        <input type="number" id="weight-input" required>
                    </div>
                    
                    <div class="button-group" style="display: flex; gap: 10px; margin-top: 15px;">
                        <button type="submit" id="submit-button" class="btn-save" style="flex: 2;">Save & Analyze</button>
                        <button type="button" id="btn-voice-start" class="btn-voice" style="flex: 1;">🎙️ Voice</button>
                    </div>
                </form>
            </div>
        </div>

        <div id="health-modal" class="modal hidden">
            <div class="modal-content">
                <div id="modal-alert-banner" class="p-4 rounded text-white text-center">
                    <h2 id="modal-status">AI ANALYSIS</h2>
                </div>
                <p id="modal-animal-id" class="font-bold mt-4"></p>
                <p id="modal-ai-text" class="italic"></p>
                <button onclick="document.getElementById('health-modal').classList.add('hidden')" class="btn-close">Close</button>
            </div>
        </div>
    `,
    notes: `
        <header>
            <h1>General Notes & Tasks 📝</h1>
            <button id="btn-add-note" class="btn-add">Add Note +</button>
        </header>

        <section class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Priority</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="notes-list"></tbody>
            </table>
        </section>

        <div id="modal-note" class="modal">
            <div class="modal-content">
                <span class="close-btn">&times;</span>
                <h2>Create New Note 📝</h2>
                <form id="form-add-note">
                    <div class="form-group">
                        <label>Title:</label>
                        <input type="text" id="note-title" required placeholder="Ej. Comprar insumos">
                    </div>
                    <div class="form-group">
                        <label>Description:</label>
                        <textarea id="note-desc" rows="3" required placeholder="Detalles de la tarea..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>Priority:</label>
                        <select id="note-priority">
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-save">Save Note</button>
                </form>
            </div>
        </div>
    `,

    settings: `
        <header>
            <h1>System Settings ⚙️</h1>
        </header>

        <div class="settings-container">
            <section class="settings-card">
                <h2>User Profile</h2>
                <form id="form-profile">
                    <div class="form-group">
                        <label>Full Name:</label>
                        <input type="text" id="user-name" value="Paula" placeholder="Your name">
                    </div>
                    <div class="form-group">
                        <label>Farm Name:</label>
                        <input type="text" id="farm-name" value="FincApp" placeholder="Name of your farm">
                    </div>
                    <div class="form-group">
                        <label>Location:</label>
                        <input type="text" id="user-location" value="Medellín" placeholder="City">
                    </div>
                    <button type="submit" class="btn-save">Update Profile</button>
                </form>
            </section>

            <section class="settings-card">
                <h2>Preferences</h2>
                <div class="pref-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <span>Dark Mode</span>
                    <label class="switch">
                        <input type="checkbox" id="dark-mode-toggle">
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="pref-item" style="display: flex; justify-content: space-between; align-items: center;">
                    <span>Email Notifications</span>
                    <label class="switch">
                        <input type="checkbox" checked>
                        <span class="slider round"></span>
                    </label>
                </div>
            </section>
        </div>
    `,



};
function navigate(pageKey) {
    const container = document.getElementById('view-container');

    // 1. Verificamos si la vista existe en nuestro objeto 'views'
    if (views[pageKey]) {
        // 2. Inyectamos el HTML de esa sección
        container.innerHTML = views[pageKey];
        
        // 3. Encendemos la lógica de la página (esto quita lo "opaco" a las funciones)
        if (pageKey === 'dashboard') {
            loadDashboardLogic();
        } else if (pageKey === 'inventory') {
            initInventoryLogic();
        } else if (pageKey === 'health') {
            initHealthLogic();    // Activa la tabla y modales de salud
        } else if (pageKey === 'weighing') {
            initWeighingLogic();  // Activa la lógica de pesaje
        } else if (pageKey === 'notes') {
            initNotesLogic();     // Activa la libreta de notas
        } else if (pageKey === 'settings') {
            initSettingsLogic();  
        }
        
        // 4. Actualizamos el estilo visual del menú (opcional)
        updateActiveLink(pageKey);
        
        // Cerramos el sidebar automáticamente en móviles al navegar (opcional)
        const sidebar = document.getElementById('sidebar');
        if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.add('collapsed');
        }
    } else {
        console.error(`La vista para '${pageKey}' no existe en el objeto views.`);
    }
}

// Función auxiliar para resaltar el link actual
function updateActiveLink(pageKey) {
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        // Quitamos la clase active de todos
        link.classList.remove('active');
        
        // Si el atributo onclick contiene el nombre de la página, lo resaltamos
        if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(pageKey)) {
            link.classList.add('active');
        }
    });
}

// --- LÓGICA DE INVENTARIO (Adaptada de tu código) ---
// --- LÓGICA DE INVENTARIO ---
function initInventoryLogic() {
    const modal = document.getElementById('modal-bovine');
    const btnAdd = document.getElementById('btn-add-bovine');
    const closeBtn = document.querySelector('.close-btn');
    const form = document.getElementById('form-add-bovine');
    const tableBody = document.getElementById('bovine-list');

    // 1. Función para pintar la tabla
    function renderRow(cow) {
        if (!tableBody) return; // Seguridad
        const row = `
            <tr>
                <td>${cow.id}</td>
                <td>${cow.tag_number}</td> 
                <td>${cow.breed}</td>      
                <td>${cow.gender}</td>
                <td>${new Date().toLocaleDateString()}</td>
                <td>${cow.weight} kg</td>
                <td><span class="badge active">${cow.status}</span></td>
                <td><button class="btn-delete" data-id="${cow.id}">Delete 🗑️</button></td>
            </tr>`;
        tableBody.innerHTML += row;
    }

    // 2. Cargar datos desde fincAppData (viene de data.js)
    if (tableBody && typeof fincAppData !== 'undefined' && fincAppData.bovines) {
        tableBody.innerHTML = '';
        fincAppData.bovines.forEach(cow => renderRow(cow));
    }

    // 3. Eventos de apertura y cierre
    if (btnAdd) btnAdd.onclick = () => { modal.style.display = 'block'; };
    if (closeBtn) closeBtn.onclick = () => { modal.style.display = 'none'; };

    // 4. Guardar datos (Sincronizado con la base de datos de tu compañero)
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            
            const newCow = {
                id: Math.floor(Math.random() * 1000), 
                // Asegúrate que en el HTML de router.js el input tenga id="cow-name"
                tag_number: document.getElementById('cow-name').value, 
                breed: document.getElementById('cow-race').value,      
                status: 'healthy', 
                gender: document.getElementById('cow-gender').value,
                weight: document.getElementById('cow-weight').value
            };

            fincAppData.bovines.push(newCow);
            localStorage.setItem('fincApp_data', JSON.stringify(fincAppData));
            renderRow(newCow);
            form.reset();
            modal.style.display = 'none';
            alert(`Vaca ${newCow.tag_number} guardada exitosamente 🐮`);
        };
    }

    // 5. Borrar datos
    if (tableBody) {
        tableBody.onclick = (e) => {
            if (e.target.classList.contains('btn-delete')) {
                const id = e.target.dataset.id;
                if(confirm("¿Seguro que quieres borrar este bovino?")) {
                    fincAppData.bovines = fincAppData.bovines.filter(c => c.id != id);
                    localStorage.setItem('fincApp_data', JSON.stringify(fincAppData));
                    e.target.closest('tr').remove();
                }
            }
        };
    }
}// <--- Esta llave es la que faltaba y hacía que lo de abajo se viera mal

// --- LÓGICA DE SALUD ---
function initHealthLogic() {
    const modal = document.getElementById('modal-health');
    const btnAdd = document.getElementById('btn-add-record');
    const form = document.getElementById('form-add-health');
    const tableBody = document.getElementById('health-list');

    function renderHealthRow(record, index) {
        const row = `
            <tr>
                <td>${record.cowId}</td>
                <td>${record.date}</td>
                <td>${record.treatment}</td>
                <td>${record.vet}</td>
                <td>${record.nextDose || 'N/A'}</td>
                <td><span class="badge completed">Completed</span></td>
                <td><button class="btn-delete" data-index="${index}">Delete 🗑️</button></td>
            </tr>`;
        tableBody.innerHTML += row;
    }

    const healthData = fincAppData.healthRecords || [];
    tableBody.innerHTML = '';
    healthData.forEach((record, index) => renderHealthRow(record, index));

    if (btnAdd) btnAdd.onclick = () => modal.style.display = 'block';

    form.onsubmit = (e) => {
        e.preventDefault();
        const newRecord = {
            cowId: document.getElementById('health-cow').value,
            treatment: document.getElementById('health-treatment').value,
            vet: document.getElementById('health-vet').value,
            nextDose: document.getElementById('health-next').value,
            date: new Date().toLocaleDateString()
        };
        fincAppData.healthRecords.push(newRecord);
        localStorage.setItem('fincApp_data', JSON.stringify(fincAppData));
        renderHealthRow(newRecord, fincAppData.healthRecords.length - 1);
        form.reset();
        modal.style.display = 'none';
    };
}

// ... (Aquí pegas las de Notes y Settings que ya tienes igualitas)
function initNotesLogic() {
    const modal = document.getElementById('modal-note');
    const btnAdd = document.getElementById('btn-add-note');
    const closeBtn = document.querySelector('.close-btn');
    const form = document.getElementById('form-add-note');
    const tableBody = document.getElementById('notes-list');

    function renderNoteRow(note, index) {
        const row = `
            <tr>
                <td>${note.date}</td>
                <td><strong>${note.title}</strong></td>
                <td>${note.description}</td>
                <td><span class="badge ${note.priority.toLowerCase()}">${note.priority}</span></td>
                <td><button class="btn-delete" data-index="${index}">Done ✅</button></td>
            </tr>
        `;
        tableBody.innerHTML += row;
    }

    // Cargar notas guardadas
    const savedNotes = JSON.parse(localStorage.getItem('fincApp_notes')) || [];
    tableBody.innerHTML = '';
    savedNotes.forEach((note, index) => renderNoteRow(note, index));

    btnAdd.onclick = () => modal.style.display = 'block';
    closeBtn.onclick = () => modal.style.display = 'none';

    form.onsubmit = (e) => {
        e.preventDefault();
        const newNote = {
            title: document.getElementById('note-title').value,
            description: document.getElementById('note-desc').value,
            priority: document.getElementById('note-priority').value,
            date: new Date().toLocaleDateString()
        };

        savedNotes.push(newNote);
        localStorage.setItem('fincApp_notes', JSON.stringify(savedNotes));
        
        tableBody.innerHTML = '';
        savedNotes.forEach((note, index) => renderNoteRow(note, index));
        
        form.reset();
        modal.style.display = 'none';
    };

    tableBody.onclick = (e) => {
        if (e.target.classList.contains('btn-delete')) {
            const index = e.target.dataset.index;
            savedNotes.splice(index, 1);
            localStorage.setItem('fincApp_notes', JSON.stringify(savedNotes));
            tableBody.innerHTML = '';
            savedNotes.forEach((n, i) => renderNoteRow(n, i));
        }
    };
}

function initSettingsLogic() {
    const profileForm = document.getElementById('form-profile');
    const darkModeToggle = document.getElementById('dark-mode-toggle');

    // 1. Sincronizar el switch con el estado actual
    if (localStorage.getItem('theme') === 'dark') {
        darkModeToggle.checked = true;
    }

    // 2. Lógica del Dark Mode
    darkModeToggle.addEventListener('change', () => {
        if (darkModeToggle.checked) {
            document.documentElement.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    // 3. Actualizar Perfil
    profileForm.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('user-name').value;
        localStorage.setItem('userName', name); // Guardamos el nombre
        alert(`¡Perfil actualizado, ${name}! ✨`);
    };
}

// Al final de router.js, añade estas líneas:
window.navigate = navigate; 
window.initInventoryLogic = initInventoryLogic;
window.initHealthLogic = initHealthLogic;
window.initNotesLogic = initNotesLogic;
window.initSettingsLogic = initSettingsLogic;




