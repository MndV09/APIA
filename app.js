document.getElementById('math-form').addEventListener('submit', async function(event) {
    // 1. Prevenir que el formulario se envíe de la forma tradicional
    event.preventDefault();

    // 2. Obtener los elementos del DOM
    const expressionInput = document.getElementById('expression');
    const responseMessage = document.getElementById('response-message');
    
    // 3. Obtener el valor del campo de texto
    const mathExpression = expressionInput.value;

    // URL de tu API en AWS. (Usa http o https según tu configuración)
    const apiUrl = 'https://amanda09.app.n8n.cloud/webhook/calculate-proxy'; 

    try {
        // 4. Enviar los datos a la API de Python usando 'fetch'
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operacion: mathExpression
            })
        });

        const data = await response.json();

        // 5. Manejar la respuesta del servidor
        if (!response.ok) {
            // Si la API devuelve un error (ej. 400, 500)
            throw new Error(data.error || 'Ocurrió un error en el servidor');
        }

        // Éxito: Mostrar el resultado
        responseMessage.textContent = `Éxito. Resultado: ${data.resultado}`;
        responseMessage.className = 'alert alert-success mt-4 d-block';
        expressionInput.value = ''; // Limpiar el campo

    } catch (error) {
        // Error: Mostrar el mensaje de error
        responseMessage.textContent = `Error: ${error.message}`;
        responseMessage.className = 'alert alert-danger mt-4 d-block';
    }
});