import { PRODUCTS, getCategories } from "../../../data/data";
import { addToCart } from "../../../utils/cartStorage";
import { getSession } from "../../../utils/storage";

const buscador = document.getElementById("buscador") as HTMLInputElement;
const listaCategorias = document.getElementById("lista-categorias") as HTMLUListElement;
const contenedor = document.getElementById("contenedor-productos") as HTMLElement;

const renderProducts = (products = PRODUCTS): void => {
    contenedor.innerHTML = "";

    products.forEach(product => {
        const article = document.createElement("article");
        article.innerHTML = `
            <img src="${product.imagen}" alt="${product.nombre}">
            <h3>${product.nombre}</h3>
            <p>${product.descripcion}</p>
            <p><strong>$${product.precio}</strong></p>
            <button>Agregar</button>
        `;

        article.querySelector("button")?.addEventListener("click", () => {
            addToCart(product);
            alert(`${product.nombre} agregado al carrito`);
        });

        contenedor.appendChild(article);
    });
};

const renderCategories = (): void => {
    listaCategorias.innerHTML = "";

    getCategories().forEach(cat => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="#">${cat.nombre}</a>`;

        li.addEventListener("click", () => {
            renderProducts(
                PRODUCTS.filter(p =>
                    p.categorias?.some(c => c.id === cat.id)
                )
            );
        });

        listaCategorias.appendChild(li);
    });
};

buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const filtrados = PRODUCTS.filter(p =>
        p.nombre.toLowerCase().includes(texto)
    );

    if (filtrados.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron productos</p>";
        return;
    }

    renderProducts(filtrados);
});


renderCategories();
renderProducts();