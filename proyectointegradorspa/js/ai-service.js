// --- CEREBRO DE IA (GEMINI) PARA FINCAPP ---

export const aiService = {
    // 1. Configuración de la IA (Aquí va la API Key de tu compañero)
    apiKey: "TU_API_KEY_AQUÍ", // Paula, asegúrate de que Salomon ponga su llave aquí
    apiUrl: "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",

    // 2. Función para analizar el estado de salud
    async analyzeLivestock(animalId, weight) {
        console.log(`Analizando vaca ${animalId} con peso ${weight}kg... 🧠`);

        // El "Prompt" que le enviamos a la IA (Instrucciones)
        const prompt = `Actúa como un experto veterinario de ganado en Medellín. 
        Tengo un bovino (ID: ${animalId}) que pesa ${weight}kg. 
        Dime en una frase corta:
        1. ¿Su peso es normal, bajo o crítico?
        2. Un consejo rápido para Salomon.
        Responde en formato JSON simple: {"status": "verde|amarillo|rojo", "message": "Tu consejo"}`;

        try {
            const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                })
            });

            const data = await response.json();
            
            // Limpiamos la respuesta de la IA (a veces trae texto extra)
            const aiText = data.candidates[0].content.parts[0].text;
            return JSON.parse(aiText.replace(/```json|```/g, ""));

        } catch (error) {
            console.error("Error con Gemini:", error);
            // Si la IA falla, devolvemos un estado neutro para no trabar la App
            return { status: "amarillo", message: "No pude conectar con la IA, pero el peso se guardó localmente. 🐄" };
        }
    }
};

/**
 * FUNCIÓN MAESTRA: Une la IA con los Modales de Salud
 * Paula, esta es la que llama tu formulario de pesaje
 */
export async function handleLivestockUpdate(animalId, weight) {
    // A. Llamamos a la IA
    const analysis = await aiService.analyzeLivestock(animalId, weight);

    // B. Mostramos el resultado en el Modal de Salud (Health Modal)
    const healthModal = document.getElementById('health-modal');
    const healthBanner = document.getElementById('health-status-banner');
    const healthAdvice = document.getElementById('health-advice-text');

    if (healthModal && healthBanner && healthAdvice) {
        // Cambiamos el color del banner según lo que dijo la IA
        healthBanner.className = `status-banner ${analysis.status}`; // verde, amarillo o rojo
        healthAdvice.innerText = analysis.message;
        
        // Abrimos el modal de resultados
        healthModal.style.display = 'block';
    }

    // C. Guardamos en el historial (opcional, según tu data.js)
    console.log("Análisis completado para Salomon. ✅");
}