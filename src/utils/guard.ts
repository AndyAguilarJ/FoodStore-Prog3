import { getSession } from "./storage";

export const protectRoute = (): void => {
    const user = getSession();
    const path = window.location.pathname;

    console.log("PATH:", path);
    console.log("USER:", user);

    if (
        path.startsWith("/src/pages/auth/login") ||    
        path.startsWith("/src/pages/auth/registro")   
    ) {
        return;
    }

    if (!user) {
        window.location.href = "/src/pages/auth/login/login.html";  
        return;
    }

    if (path.startsWith("/src/pages/admin/") && user.rol !== "admin") {  
        window.location.href = "/src/pages/client/client.html";
        return;
    }

    if (path.startsWith("/src/pages/client/") && user.rol !== "client") { 
        window.location.href = "/src/pages/admin/admin.html";
        return;
    }
};
