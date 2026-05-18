//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado === null) 
        {
    return [];
    }
    return JSON.parse(carritoGuardado);
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let cardProducto = elementoClickeado.parentElement;
    let nombreProducto = cardProducto.querySelector(".nombre-producto").textContent;
    let precioProducto = parseInt(cardProducto.querySelector(".precio-producto").textContent.replace("$", ""));

    let carrito = obtenerCarrito();

    let productoExistente = carrito.find(producto => producto.nombre === nombreProducto);
    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({ nombre: nombreProducto, precio: precioProducto, cantidad: 1 });
    }

    alert("Un/una: " + nombreProducto + " fue agregado al carrito");

    console.log(carrito);

    guardarCarrito(carrito);
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let cardProducto = elementoClickeado.parentElement;
    let nombreProducto = cardProducto.querySelector(".nombre-producto").textContent;

    let carrito = obtenerCarrito();

    if (carrito.length === 0) {
        alert("No hay ningún producto guardado en el carrito");
        return;
    }

    let productoExistente = carrito.find(producto => producto.nombre === nombreProducto);

    if (!productoExistente) {
        alert("No hay más " + nombreProducto + " en el carrito");
        return;
    }

    if (productoExistente) {
        productoExistente.cantidad--;
        alert("Un/una: " + nombreProducto + " fue eliminado del carrito");
    }

    carrito = carrito.filter(producto => producto.cantidad > 0);

    // imprimo en consola cuando se resta para verificar el array en las pruebas
    console.log(carrito);

    guardarCarrito(carrito);
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
