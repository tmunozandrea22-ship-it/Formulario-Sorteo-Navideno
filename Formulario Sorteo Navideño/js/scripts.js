/**
 * scripts.js
 * Lógica JavaScript para el formulario de pedidos con validación de campos obligatorios
 * y restricción de caracteres para el campo de teléfono (SOLO DÍGITOS).
 */

// FUNCIÓN PARA RESTRINGIR LA ENTRADA DE CARACTERES EN EL TELÉFONO Y GESTIONAR EL CONTADOR
document.addEventListener('DOMContentLoaded', () => {
    const telefonoInput = document.getElementById('telefono');
    const textarea = document.getElementById('descripcion');
    const contador = document.getElementById('contadorCaracteres');
    const max = 500;

    // --- RESTRICCIÓN DE ENTRADA PARA EL TELÉFONO (SOLO DÍGITOS 0-9) ---
    telefonoInput.addEventListener('keypress', function(e) {
        const charCode = (e.which) ? e.which : e.keyCode;
        
        // 48 a 57 son números (dígitos 0-9).
        // Si la tecla presionada no está en este rango, cancela la entrada (e.preventDefault()).
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            e.preventDefault();
        }
    });

    // --- LÓGICA DEL CONTADOR DE CARACTERES ---
    function actualizarContador() {
        const actual = textarea.value.length;
        contador.textContent = `${actual} / ${max}`;
    }

    // Inicializa el contador al cargar la página
    actualizarContador(); 
    
    // Escucha cada pulsación de tecla para actualizar el contador
    textarea.addEventListener('input', actualizarContador);
});


// FUNCIÓN PRINCIPAL DE PROCESAMIENTO Y VALIDACIÓN
function procesarPedido() {
    // 1. Obtener los valores de los campos
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const cantidadNinos = document.getElementById('cantidadNinos').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();

    // 2. Realizar la validación OBLIGATORIA

    // Validación de Nombre
    if (nombre === "") {
        alert("🚨 ERROR: Por favor, dejenos saber su nombre 😊"); 
        document.getElementById('nombre').focus();
        return; 
    }

    // Validación de Email (Campo no vacío)
    if (email === "") {
        alert("🚨 ERROR: Por favor, ¡dejenos su correo electrónico para ponernos en contacto!");
        document.getElementById('email').focus();
        return;
    }
    
    // Validación de Email (Formato: debe contener @)
    if (!email.includes('@')) {
        alert("🚨 ERROR: El correo electrónico no parece ser válido. Por favor, asegúrese de incluir el símbolo '@'.");
        document.getElementById('email').focus();
        return;
    }

    // Validación de Teléfono (Solo verifica que no esté vacío)
    if (telefono === "") {
        alert("🚨 ERROR: ¡Hey! No olvide su número telefónico 😉"); 
        document.getElementById('telefono').focus();
        return;
    }
    
    // Validación de Cantidad de Niños
    if (cantidadNinos === "" || isNaN(cantidadNinos) || parseInt(cantidadNinos) <= 0) {
        alert("🚨 ERROR: Por favor, indique una cantidad válida de niños.");
        document.getElementById('cantidadNinos').focus();
        return;
    }

    // Validación de Descripción
    if (descripcion === "") {
        alert("🚨 ERROR: Por favor, recuerde dejarnos tu mensaje para saber exactamente el deseo de su pequeño 💖"); 
        document.getElementById('descripcion').focus();
        return;
    }

    // 3. Si todas las validaciones pasan, procede con el mensaje de éxito
    alert("🎉 Pedido procesado. ¡Gracias por tu participación en el sorteo!");
    
    // 4. Limpia todos los campos del formulario.
    document.getElementById('miFormulario').reset();
}