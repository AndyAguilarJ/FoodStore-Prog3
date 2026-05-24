import { protectRoute } from "./utils/guard";

document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;
    if (
        path.startsWith("/src/pages/auth/login") ||
        path.startsWith("/src/pages/auth/registro")
    ) {
        return;
    }

    protectRoute();
});