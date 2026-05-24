import { getCart, removeFromCart } from "../../../utils/cartStorage";

const container = document.getElementById("cart-container") as HTMLElement;
const total = document.getElementById("total") as HTMLElement;

const renderCart = (): void => {
    const cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>El carrito está vacío</p>";
        total.textContent = "0";
        return;
    }

    let totalCompra = 0;

    cart.forEach(item => {
        totalCompra += item.product.precio * item.cantidad;

        const article = document.createElement("article");
        article.innerHTML = `
            <h3>${item.product.nombre}</h3>
            <p>Precio: $${item.product.precio}</p>
            <p>Cantidad: ${item.cantidad}</p>
            <button>Eliminar</button>
        `;

        article.querySelector("button")?.addEventListener("click", () => {
            removeFromCart(item.product.id);
            renderCart();
        });

        container.appendChild(article);
    });

    total.textContent = totalCompra.toString();
};

renderCart();