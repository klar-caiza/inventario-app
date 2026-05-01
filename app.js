let productos = JSON.parse(localStorage.getItem("productos")) || [];

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

// 🔔 Notificación tipo app
function mostrarToast(mensaje) {
    const toast = document.getElementById("toast");
    toast.textContent = mensaje;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function agregarProducto() {
    const nombre = document.getElementById("nombre").value.trim();
    const cantidad = parseInt(document.getElementById("cantidad").value);
    const precio = parseFloat(document.getElementById("precio").value);

    // 🔹 Validar nombre (ahora permite números también: ejemplo "Coca Cola 500ml")
    const nombreValido = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s]{2,50}$/;

    if (!nombreValido.test(nombre)) {
        mostrarToast("Nombre inválido");
        return;
    }

    // 🔹 Validar cantidad
    if (isNaN(cantidad) || cantidad <= 0 || cantidad > 10000) {
        mostrarToast("Cantidad inválida");
        return;
    }

    // 🔹 Validar precio
    if (isNaN(precio) || precio <= 0 || precio > 100000) {
        mostrarToast("Precio inválido");
        return;
    }

    productos.push({ nombre, cantidad, precio });

    guardar();
    mostrarProductos();
    limpiarCampos();

    mostrarToast("Producto agregado correctamente ✅");
}

function mostrarProductos() {
    const tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";

    productos.forEach((p, i) => {
        tabla.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.cantidad}</td>
                <td>$${p.precio}</td>
                <td>
                    <button class="btn-editar" onclick="editarProducto(${i})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminarProducto(${i})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function eliminarProducto(index) {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    productos.splice(index, 1);
    guardar();
    mostrarProductos();

    mostrarToast("Producto eliminado 🗑️");
}

function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";
}

function editarProducto(index) {
    const producto = productos[index];

    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("cantidad").value = producto.cantidad;
    document.getElementById("precio").value = producto.precio;

    productos.splice(index, 1);
    guardar();
    mostrarProductos();

    mostrarToast("Editando producto ✏️");
}

mostrarProductos();