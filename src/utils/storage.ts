import type { IUser } from "../types/user";

const USERS_KEY = "users";
const SESSION_KEY = "userData";

export const getUsers = (): IUser[] => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
};

//Guardar User
export const saveUser = (user: IUser): void => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

//Login User
export const loginUser = (email: string, password: string): IUser | null => {
    const users = getUsers();

    const user = users.find(
        (u) => u.email === email && u.password === password
    );

    if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        return user;
    }

    return null;
};

export const getSession = (): IUser | null => {
    const user = localStorage.getItem(SESSION_KEY);
    return user ? JSON.parse(user) : null;
};

export const logout = (): void => {
    localStorage.removeItem(SESSION_KEY);
};