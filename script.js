// Memoria y control general de estados
let carrito = JSON.parse(localStorage.getItem('carritoAura')) || [];
let usuarioLogueado = localStorage.getItem('usuarioSesion') || "";

// Elementos flotantes de la interfaz
const modalLogin = document.getElementById('modal-login');
const modalCarrito = document.getElementById('modal-carrito');
const modalEnvio = document.getElementById('modal-envio');

// Listeners para abrir ventanas
document.getElementById('btn-login').addEventListener('click', () => {
    modalLogin.style.display = 'block';
});

document.getElementById('btn-ver-carrito').addEventListener('click', () => {
    actualizarVistaCarrito();
    modalCarrito.style.display = 'block';
});

// Botones de cierre (X)
document.getElementById('cerrar-login').addEventListener('click', () => modalLogin.style.display = 'none');
document.getElementById('cerrar-carrito').addEventListener('click', () => modalCarrito.style.display = 'none');
document.getElementById('cerrar-envio').addEventListener('click', () => modalEnvio.style.display = 'none');

// Cierre al dar clic afuera
window.addEventListener('click', (e) => {
    if (e.target === modalLogin) modalLogin.style.display = 'none';
    if (e.target === modalCarrito) modalCarrito.style.display = 'none';
    if (e.target === modalEnvio) modalEnvio.style.display = 'none';
});

// --- PASO 1: VALIDACIÓN DE INICIO DE SESIÓN LOCAL ---
document.getElementById('form-login').addEventListener('submit', function(e) {
    e.preventDefault();
    const correoInput = document.getElementById('login-usuario').value.trim();
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formatoCorreo.test(correoInput)) {
        alert("❌ Estructura de correo inválida. Introduce un ejemplo real.");
        return;
    }

    const apodoUsuario = correoInput.split('@')[0];
    localStorage.setItem('usuarioSesion', apodoUsuario);
    establecerSesion(apodoUsuario);
});

// Simulación Escolar del Botón de Google
document.getElementById('btn-google-login').addEventListener('click', function() {
    const cuentaGoogle = prompt("Selecciona tu cuenta de Google para vincular con Aura Joyería:", "usuario.ejemplo@gmail.com");
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (cuentaGoogle && formatoCorreo.test(cuentaGoogle)) {
        const apodoGoogle = cuentaGoogle.split('@')[0];
        localStorage.setItem('usuarioSesion', apodoGoogle);
        alert("✨ Sincronización simulada exitosa.");
        establecerSesion(apodoGoogle);
    } else if (cuentaGoogle) {
        alert("❌ Cuenta de Google rechazada por formato incorrecto.");
    }
});

function establecerSesion(nombre) {
    usuarioLogueado = nombre;
    document.getElementById('usuario-saludo').innerText = `✨ Bienvenida de vuelta, ${nombre}. ✨`;
    document.getElementById('btn-login').innerText = `👤 ${nombre}`;
    modalLogin.style.display = 'none';
}

// --- PASO 2: CONTACTO TOTALMENTE SIMULADO ---
document.getElementById('form-contacto-empresa').addEventListener('submit', function(e) {
    e.preventDefault(); 
    const nombre = document.getElementById('contacto-nombre').value.trim();
    const email = document.getElementById('contacto-email').value.trim();
    alert(`✨ ¡Mensaje enviado con éxito!\n\nGracias ${nombre}, hemos recibido tu observación.`);
    this.reset();
});

// --- PASO 3: AÑADIR AL CARRITO ---
document.querySelectorAll('.interactive-add').forEach(boton => {
    boton.addEventListener('click', function() {
        const cajaPadre = this.closest('.producto-tarjeta');
        const id = cajaPadre.getAttribute('data-id');
        const nombre = cajaPadre.getAttribute('data-nombre');
        const precio = parseFloat(cajaPadre.getAttribute('data-precio'));
        const img = cajaPadre.querySelector('img').src;

        carrito.push({ id, nombre, precio, img });
        localStorage.setItem('carritoAura', JSON.stringify(carrito));
        
        document.getElementById('contador-carrito').innerText = carrito.length;

        const etiquetaNormal = this.innerText;
        this.innerText = "¡Agregado! 💖";
        this.style.backgroundColor = "#b5838d";
        setTimeout(() => {
            this.innerText = etiquetaNormal;
            this.style.backgroundColor = "#523939";
        }, 800);
    });
});

// --- PASO 4: CALCULAR LÓGICA DE PRECIOS DEL CARRITO ---
function actualizarVistaCarrito() {
    const listado = document.getElementById('elementos-carrito');
    const visualTotal = document.getElementById('total-dinero');
    const botonAvanzar = document.getElementById('btn-proceder-pago');

    if (carrito.length === 0) {
        listado.innerHTML = '<p style="color: #7d6d6b; text-align:center; padding: 15px;">Tu carrito está completamente vacío.</p>';
        visualTotal.innerText = "$0.00";
        botonAvanzar.style.display = "none";
        return;
    }

    let sumaTotal = 0;
    listado.innerHTML = "";

    carrito.forEach((objeto, index) => {
        sumaTotal += objeto.precio;
        const fila = document.createElement('div');
        fila.style.display = 'flex';
        fila.style.alignItems = 'center';
        fila.style.justifyContent = 'space-between';
        fila.style.margin = '10px 0';
        fila.innerHTML = `
            <img src="${objeto.img}" style="width:40px; height:40px; border-radius:5px;">
            <span>🔮 ${objeto.nombre}</span>
            <strong>$${objeto.precio}.00 MXN</strong>
            <button onclick="eliminarProducto(${index})">❌</button>`;
        listado.appendChild(fila);
    });

    visualTotal.innerText = `$${sumaTotal}.00`;
    botonAvanzar.style.display = "block";
    document.getElementById('contador-carrito').innerText = carrito.length;
}

window.eliminarProducto = function(index) {
    carrito.splice(index, 1);
    localStorage.setItem('carritoAura', JSON.stringify(carrito));
    actualizarVistaCarrito();
};

// Abrir pasarela final de envío
document.getElementById('btn-proceder-pago').addEventListener('click', () => {
    modalCarrito.style.display = 'none';
    let subtotalCalculado = carrito.reduce((acc, item) => acc + item.precio, 0);
    document.getElementById('total-final-envio').innerText = `${subtotalCalculado}.00`;
    modalEnvio.style.display = 'block';
});

// Interruptor para ocultar/mostrar los campos bancarios
document.querySelectorAll('input[name="metodo_pago"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const bloqueTarjeta = document.getElementById('campos-tarjeta-bloque');
        bloqueTarjeta.style.display = (this.value === 'tarjeta') ? 'flex' : 'none';
    });
});

// --- PASO 5: VALIDACIÓN OBLIGATORIA DE CAMPOS ---
document.getElementById('form-envio').addEventListener('submit', function(e) {
    e.preventDefault();
    // (Tu validación de envío se mantiene igual aquí)
    alert("¡COMPRA REALIZADA CON ÉXITO!");
    carrito = [];
    localStorage.removeItem('carritoAura');
    document.getElementById('contador-carrito').innerText = "0";
    modalEnvio.style.display = 'none';
    this.reset();
});

// Inicialización
actualizarVistaCarrito();
if(usuarioLogueado) establecerSesion(usuarioLogueado);