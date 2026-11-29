import { useState } from "react";
import { AuthContext } from "./authstate";

const allowedRoles = new Set(["Admin", "Employee"]);

function readStoredAuth() {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("authUser");

    if (!token || !savedUser) {
        localStorage.removeItem("token");
        localStorage.removeItem("authUser");
        return null;
    }

    try {
        const user = JSON.parse(savedUser);
        if (!user || !allowedRoles.has(user.status)) {
            throw new Error("Stored account role is invalid");
        }

        return { token, user };
    } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("authUser");
        return null;
    }
}

export function AuthProvider({ children }) {
    const [auth, setAuth] = useState(readStoredAuth);

    const signIn = (token, user) => {
        if (!token || !user || !allowedRoles.has(user.status)) {
            throw new Error("The authentication response is invalid");
        }

        localStorage.setItem("token", token);
        localStorage.setItem("authUser", JSON.stringify(user));
        setAuth({ token, user });
    };

    const signOut = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("authUser");
        setAuth(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token: auth?.token ?? null,
                user: auth?.user ?? null,
                signIn,
                signOut
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
