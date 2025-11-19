// Productos personalizados para tu tienda natural
const productos = [
    { nombre: "Shampoo Natural de Aloe Vera", descripcion: "Para cabello suave y brillante, 100% orgánico.", precio: 15.00, imagen: "https://via.placeholder.com/300x200?text=Shampoo+Natural" },
    { nombre: "Crema Hidratante para Manos", descripcion: "Con aceite de argán, ideal para piel seca.", precio: 12.00, imagen: "https://via.placeholder.com/300x200?text=Crema+Manos" },
    { nombre: "Mascarilla Facial de Arcilla Verde", descripcion: "Purifica y revitaliza la piel del rostro.", precio: 18.00, imagen: "https://via.placeholder.com/300x200?text=Mascarilla+Rostro" },
    // Agrega más si quieres
];

const productosGrid = document.querySelector('.productos-grid');

// Función para mostrar productos
function renderProductos() {
    productos.forEach(producto => {
        const div = document.createElement('div');
        div.className = 'producto';
        div.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p>Precio: $${producto.precio.toFixed(2)}</p>
            <button onclick="agregarAlCarrito('${producto.nombre}', ${producto.precio})">Agregar al Carrito</button>
        `;
        productosGrid.appendChild(div);
    });
}

// Carrito simple (se guarda en tu navegador)
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert(`${nombre} agregado al carrito! Total items: ${carrito.length}`);
}

// Cargar productos al abrir la página
renderProductos();