function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado === null)
        {
    return [];
    }
    return JSON.parse(carritoGuardado);
}

function cargarProductosCarrito() 
{
    let carrito = obtenerCarrito();
    let tabla = document.getElementById("tabla-carrito");
    let total = 0;

    // Pongo la tabla vacía porque sino cuando se vacía el carrito, se siguen mostrando los productos anteriores. ahora al vaciarse y llamar a la funcion, se muestra la tabla vacía.
    tabla.innerHTML = `
        <tr class="fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>
    `;

    carrito.forEach(producto => {
        tabla.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>$${producto.precio}</td>
            </tr>
        `;
        total += producto.precio * producto.cantidad;
    });

    document.getElementById("valor-final").textContent = "El valor final a pagar es de: $" + total;
}

function limpiarCarrito() 
{
    localStorage.clear();
    alert("Carrito limpiado correctamente");
    cargarProductosCarrito();
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});