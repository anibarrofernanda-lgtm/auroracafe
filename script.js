document.addEventListener("DOMContentLoaded", () => {
   const botonCarta = document.querySelector(".btn-primary"); 
    
    if (botonCarta) {
        botonCarta.addEventListener("click", () => {
            const seccionMenu = document.getElementById("menu");
            if (seccionMenu) {
                seccionMenu.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    const botonPromo = document.getElementById("special-btn"); 
    
    if (botonPromo) {
        botonPromo.addEventListener("click", () => {
            alert("🎉 ¡Promoción del día! 🎉\n\nHoy comprando un Capuccino Premium, te regalamos un Croissant de Almendras.");
        });
    }

    const pestañas = document.querySelectorAll(".category-list li");
    const productos = document.querySelectorAll(".product-card");

    pestañas.forEach(pestaña => {
        pestaña.style.cursor = "pointer";

        pestaña.addEventListener("click", () => {
            pestañas.forEach(p => {
                p.style.fontWeight = "normal";
                p.style.color = "var(--color-text)";
                p.style.borderBottom = "none";
            });

            pestaña.style.fontWeight = "bold";
            pestaña.style.color = "var(--color-secondary)";
            pestaña.style.borderBottom = "2px solid var(--color-secondary)";

            const categoriaSeleccionada = pestaña.getAttribute("data-target");

            productos.forEach(producto => {
                const categoriaProducto = producto.getAttribute("data-category");

                if (categoriaSeleccionada === "todos" || categoriaSeleccionada === categoriaProducto) {
                    producto.style.display = "block";
                } else {
                    producto.style.display = "none";
                }
            });
        });
    });

    const tarjetasProductos = document.querySelectorAll(".product-card");
    let contadorCarrito = 0;

    tarjetasProductos.forEach(tarjeta => {
        tarjeta.style.cursor = "pointer"; 
        
        tarjeta.addEventListener("click", () => {
            const nombreProducto = tarjeta.querySelector("h3").innerText;
            contadorCarrito++;
            alert(`🛒 ¡Agregado al carrito!\n\nProducto: ${nombreProducto}\nTotal acumulado en el carrito: ${contadorCarrito} items`);
        });
    });

});