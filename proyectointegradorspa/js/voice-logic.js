// --- ASISTENTE DE VOZ DE FINCAPP ---
const voiceAssistant = {
    // 1. Configuración del reconocimiento
    recognition: null,
    isListening: false,

    init() {
        // Verificamos si el navegador soporta voz (Chrome, Edge, etc.)
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            console.error("Tu navegador no soporta reconocimiento de voz. ❌");
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.lang = 'es-CO'; // Configurado para Salomon (Español Colombia)
        this.recognition.continuous = false;
        this.recognition.interimResults = false;

        // 2. Qué hacer cuando Salomon termina de hablar
        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.toLowerCase();
            console.log("Salomon dijo: ", transcript);
            this.handleCommand(transcript);
        };

        this.recognition.onend = () => {
            this.isListening = false;
            console.log("Micrófono apagado.");
        };

        this.recognition.onerror = (event) => {
            console.error("Error de voz: ", event.error);
            this.isListening = false;
        };
    },

    // 3. Encender el micrófono
    startListening() {
        if (!this.recognition) this.init();
        
        if (!this.isListening) {
            this.recognition.start();
            this.isListening = true;
            alert("Escuchando... Di el ID y el peso (Ej: 'Vaca 105 peso 450') 🎙️");
        }
    },

    // 4. Procesar lo que escuchó (La lógica de tu compañero)
    handleCommand(text) {
        // Ejemplo simple: buscar números en la frase
        const numbers = text.match(/\d+/g);
        
        if (numbers && numbers.length >= 2) {
            const id = numbers[0];
            const weight = numbers[1];
            
            // Llenamos los campitos del formulario automáticamente
            const tagInput = document.getElementById('tag-input');
            const weightInput = document.getElementById('weight-input');

            if (tagInput && weightInput) {
                tagInput.value = id;
                weightInput.value = weight;
                alert(`Entendido: Vaca ${id} con ${weight}kg. ¡Dale a guardar! 🐮`);
            }
        } else {
            alert("No te entendí bien, Salomon. Intenta decir: 'Vaca [número] peso [número]'");
        }
    }
};

// IMPORTANTE: Exportamos para que Paula lo use en main.js
export default voiceAssistant;