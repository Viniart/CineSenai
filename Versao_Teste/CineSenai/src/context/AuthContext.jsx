import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const salvo = localStorage.getItem('user');

    const [user, setUser] = useState(salvo ? JSON.parse(salvo) : null)

    const login = (dados) => {
        const usuario = { nome: dados.nome, cargo: dados.cargo };
        localStorage.setItem('token', dados.token);
        localStorage.setItem('user', JSON.stringify(usuario));
        setUser(usuario);
    }

    const logout = () => {
        localStorage.clear();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }} >
            {children}
        </AuthContext.Provider >
    );
}

export const useAuth = () => useContext(AuthContext)