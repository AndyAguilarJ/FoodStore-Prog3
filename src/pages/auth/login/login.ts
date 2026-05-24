import { loginUser } from "../../../utils/storage";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form") as HTMLFormElement;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = (document.getElementById("email") as HTMLInputElement).value;
        const password = (document.getElementById("password") as HTMLInputElement).value;

        const user = loginUser(email, password);

        if (user) {
            alert("Login exitoso");

            if (user.rol === "admin") {
                window.location.href = "../../admin/admin.html";
            } else {
                window.location.href = "../../client/client.html";
            }

        } else {
            alert("Credenciales incorrectas");
        }
    });
});