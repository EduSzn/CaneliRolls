
// ========================================
// VENTANAS EMERGENTES
// ========================================

const botones = document.querySelectorAll(".nav-btn");
const modales = document.querySelectorAll(".modal");

function abrirModal(id) {
    cerrarModales();

    const modal = document.getElementById(id);

    if (modal) {
        modal.classList.add("activo");
        document.body.style.overflow = "hidden";
    }
}

function cerrarModales() {
    modales.forEach(modal => {
        modal.classList.remove("activo");
    });

    document.body.style.overflow = "";
}

// Abrir ventanas desde los botones
botones.forEach(boton => {
    boton.addEventListener("click", () => {
        abrirModal(boton.dataset.modal);
    });
});

// Cerrar ventanas con la X
document.querySelectorAll(".cerrar-modal").forEach(boton => {
    boton.addEventListener("click", cerrarModales);
});

// Cerrar al tocar fuera de la ventana
modales.forEach(modal => {
    modal.addEventListener("click", evento => {
        if (evento.target === modal) {
            cerrarModales();
        }
    });
});

// Cerrar con la tecla Escape
document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        cerrarModales();
    }
});

// ========================================
// CARRITO DE COMPRAS
// ========================================

const producto = {
    nombre: "CaneliRolls Original",
    precio: 5500
};

let cantidad = 0;

// Recuperar carrito guardado
try {
    cantidad = Math.max(
        0,
        parseInt(localStorage.getItem("carritoCaneliRolls")) || 0
    );
} catch (error) {
    cantidad = 0;
}

const contador = document.getElementById("contador-carrito");
const lista = document.getElementById("lista-carrito");
const total = document.getElementById("total-carrito");

function formatoPrecio(valor) {
    return "$" + valor.toLocaleString("es-CO") + " COP";
}

// Actualizar carrito
function actualizarCarrito() {

    contador.textContent = cantidad;
    lista.innerHTML = "";

    if (cantidad === 0) {
        lista.innerHTML = "<li>Tu carrito está vacío.</li>";
    } else {

        lista.innerHTML = `
            <li>
                <h3>${producto.nombre}</h3>

                <p>${formatoPrecio(producto.precio)} por unidad</p>

                <div class="controles-cantidad">
                    <button id="restar">−</button>
                    <strong>${cantidad}</strong>
                    <button id="sumar">+</button>
                </div>

                <p>
                    Subtotal:
                    ${formatoPrecio(producto.precio * cantidad)}
                </p>

                <button id="eliminar-producto">
                    Eliminar producto
                </button>
            </li>
        `;

        document.getElementById("sumar").onclick = () => {
            cantidad++;
            actualizarCarrito();
        };

        document.getElementById("restar").onclick = () => {
            cantidad = Math.max(0, cantidad - 1);
            actualizarCarrito();
        };

        document.getElementById("eliminar-producto").onclick = () => {
            cantidad = 0;
            actualizarCarrito();
        };
    }

    total.textContent = formatoPrecio(producto.precio * cantidad);

    // Guardar carrito en el navegador
    try {
        localStorage.setItem("carritoCaneliRolls", cantidad);
    } catch (error) {
        console.warn("No se pudo guardar el carrito.");
    }
}

// ========================================
// AGREGAR PRODUCTOS
// ========================================

document.getElementById("agregar-carrito").addEventListener("click", () => {

    cantidad++;
    actualizarCarrito();

    const boton = document.getElementById("agregar-carrito");

    boton.textContent = "¡Agregado al carrito! ✓";

    setTimeout(() => {
        boton.textContent = "Agregar al carrito";
    }, 1500);
});

// ========================================
// VACIAR CARRITO
// ========================================

document.getElementById("vaciar-carrito").addEventListener("click", () => {

    if (cantidad === 0) return;

    if (confirm("¿Deseas vaciar tu carrito?")) {
        cantidad = 0;
        actualizarCarrito();
    }
});

// ========================================
// FINALIZAR PEDIDO POR WHATSAPP
// ========================================

document.getElementById("finalizar-compra").addEventListener("click", () => {

    if (cantidad === 0) {
        alert("Agrega un producto antes de finalizar tu pedido.");
        return;
    }

    // PENDIENTE: agregar número oficial del negocio
    const telefono = "";

    if (!telefono) {
        alert("El servicio de pedidos estará disponible próximamente.");
        return;
    }

    const mensaje = `¡Hola, CaneliRolls! 🍥

Quiero realizar el siguiente pedido:

Producto: ${producto.nombre}
Cantidad: ${cantidad}
Total: ${formatoPrecio(producto.precio * cantidad)}

¡Gracias!`;

    const enlace = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

    window.open(enlace, "_blank", "noopener,noreferrer");
});

// Cargar carrito al entrar a la página
actualizarCarrito();
