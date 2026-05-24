import { saveUser } from "../../../utils/storage";
import type { IUser } from "../../../types/user";

const form = document.getElementById("registro-form") as HTMLFormElement;

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = (document.getElementById("email") as HTMLInputElement).value;
    const password = (document.getElementById("password") as HTMLInputElement).value;

    const nuevoUsuario: IUser = {
        email,
        password,
        rol: "client" // Siempre cliente por defecto
    };

    saveUser(nuevoUsuario);

    alert("Usuario registrado correctamente");
    window.location.href = "../login/login.html";
});