// src/contexts/AuthContext.tsx
"use client";

import { createContext, useState, useEffect, useCallback, ReactNode, useRef } // Pas besoin de useContext ici car useAuth est séparé
    from 'react';
import { useRouter } from 'next/navigation';
import io, { Socket } from "socket.io-client"; // Importer io et le type Socket

interface User {
    _id: string;
    username: string;
    email: string;
}

interface AuthContextType {
    token: string | null;
    user: User | null;
    isLoggedIn: boolean;
    isLoading: boolean;
    serverError?: string;
    socket: Socket | null; // Pour stocker l'instance du socket
    login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
    register: (username: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>;
    logout: () => void;
    fetchWithToken: (url: string, options?: RequestInit) => Promise<Response>;
}

const defaultAuthContextValue: AuthContextType = {
    token: null,
    user: null,
    isLoggedIn: false,
    isLoading: true,
    serverError: undefined,
    socket: null, // Initialiser le socket à null
    // Fonctions par défaut pour éviter les erreurs si le provider n'est pas prêt
    login: async () => ({ success: false, message: "Provider not ready" }),
    register: async () => ({ success: false, message: "Provider not ready" }),
    logout: () => { console.warn("AuthProvider not ready for logout"); },
    fetchWithToken: async () => new Response(null, { status: 503, statusText: "Provider not ready" }),
};

// Exporter AuthContext pour qu'il puisse être utilisé par useAuth.tsx
const AuthContext = createContext<AuthContextType>(defaultAuthContextValue);
// Si vous ne voulez pas l'exporter par défaut :
// export const AuthContext = createContext<AuthContextType>(defaultAuthContextValue);
// Mais si useAuth.tsx fait `import AuthContext from ...`, alors l'export par défaut est attendu.
// Si `useAuth.tsx` fait `import { AuthContext } from ...`, alors il faut `export const AuthContext`.
// Votre hook utilise `import AuthContext from ...` donc l'export par défaut est correct ici.

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isSocketConnected, setIsSocketConnected] = useState(false);
    // Utiliser une ref pour le socket permet de garder la même instance entre les rendus
    const socketRef = useRef<Socket | null>(null); // Utiliser une ref pour le socket
    const router = useRouter();
    const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL ?? 'http://localhost:5002';

    const performLogout = useCallback(() => {
        // ... (code de performLogout)
        console.log("AuthContext: Déconnexion...");
        localStorage.removeItem('aliceToken');
        setToken(null);
        setUser(null);
        setIsLoggedIn(false);
        if (socketRef.current) {
            console.log("AuthContext: Déconnexion du socket.");
            socketRef.current.disconnect();
            socketRef.current = null;
            setIsSocketConnected(false);
        }
        console.log("AuthContext: Redirection vers la page de connexion.");
        setIsLoading(false); // Fin du chargement
        // Rediriger vers la page de connexion
        router.push('/');
    }, [router]);

    const fetchWithToken = useCallback(async (url: string, options: RequestInit = {}) => {
        // ... (code de fetchWithToken)
        const currentToken = localStorage.getItem('aliceToken');
        const headers = new Headers(options.headers || {});
        if (!headers.has('Content-Type')) {
            headers.set('Content-Type', 'application/json');
        }
        if (currentToken) {
            headers.set('Authorization', `Bearer ${currentToken}`);
        }
        const response = await fetch(url, { ...options, headers });
        if (response.status === 401) {
            console.error("AuthContext: Erreur 401 détectée par fetchWithToken, déconnexion.");
            performLogout();
            throw new Error('Non autorisé');
        }
        return response;
    }, [backendApiUrl, performLogout]);

    const verifyTokenAndSetUser = useCallback(async (storedToken: string | null) => {
        // ... (code de verifyTokenAndSetUser)
        console.log("AuthContext: verifyTokenAndSetUser - Début", { storedTokenPresent: !!storedToken });
        if (storedToken && backendApiUrl) {
            try {
                console.log("AuthContext: Tentative de vérification avec /auth/me");
                const res = await fetchWithToken(`${backendApiUrl}/auth/me`);
                if (res.ok) {
                    const userData: User = await res.json();
                    setUser(userData);
                    setToken(storedToken);
                    setIsLoggedIn(true);
                    console.log("AuthContext: Utilisateur vérifié et défini:", userData.username);
                } else {
                    console.error("AuthContext: Échec de /auth/me, suppression du token local.");
                    localStorage.removeItem('aliceToken');
                    setToken(null);
                    setUser(null);
                    setIsLoggedIn(false);
                }
            } catch (error) {
                console.error("AuthContext: Erreur pendant la vérification /auth/me:", error);
                localStorage.removeItem('aliceToken');
                setToken(null);
                setUser(null);
                setIsLoggedIn(false);
            }
        } else {
            console.log("AuthContext: Pas de token stocké ou backendApiUrl manquant pour vérification.");
        }
        console.log("AuthContext: verifyTokenAndSetUser - Fin, setIsLoading(false)");
        setIsLoading(false);
        console.log("AuthContext: Chargement terminé, isLoading mis à false");
    }, [fetchWithToken, backendApiUrl]);

    useEffect(() => {
        console.log("AuthContext: useEffect initial pour vérifier le token.");
        const storedToken = localStorage.getItem('aliceToken');
        verifyTokenAndSetUser(storedToken);
    }, [verifyTokenAndSetUser]);

    // Effet pour gérer la connexion et déconnexion du socket
    useEffect(() => {
        // Se connecter seulement si on a un token (utilisateur authentifié)
        if (token && !socketRef.current) {
            const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5002", { // URL de votre serveur Socket.IO
                auth: { // Envoyer le token pour l'authentification Socket.IO
                    token: token
                },
                // autoConnect: false, // Peut être utile si vous voulez contrôler manuellement
            });

            newSocket.on('connect', () => {
                console.log('Socket.IO: Connecté au serveur!', newSocket.id);
                socketRef.current = newSocket;
                setIsSocketConnected(true);
            });

            newSocket.on('disconnect', (reason) => {
                console.log('Socket.IO: Déconnecté du serveur.', reason);
                socketRef.current = null;
                setIsSocketConnected(false);
            });

            newSocket.on('connect_error', (err) => {
                console.error('Socket.IO: Erreur de connexion:', err.message);
                // Peut-être tenter une reconnexion ou informer l'utilisateur
            });

            // Nettoyage : se déconnecter quand le composant est démonté ou le token change
            return () => {
                console.log("Socket.IO: Nettoyage, déconnexion du socket.");
                newSocket.disconnect();
                socketRef.current = null;
                setIsSocketConnected(false);
            };
        } else if (!token && socketRef.current) {
            // Si le token disparaît (déconnexion), déconnecter le socket
            console.log("Socket.IO: Token disparu, déconnexion du socket.");
            socketRef.current.disconnect();
            socketRef.current = null;
            setIsSocketConnected(false);
        }
    }, [token]); // Dépend du token

    interface LoginResponse { token: string; _id: string; username: string; email: string; message?: string; }
    interface RegisterResponse extends LoginResponse {}

    const login = async (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
        // ... (code de login)
        console.log("AuthContext: Tentative de connexion...");
        try {
            if (!backendApiUrl) throw new Error("Backend URL non configuré");
            const response = await fetch(`${backendApiUrl}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data: LoginResponse = await response.json();
            if (!response.ok) throw new Error(data.message || 'Échec de la connexion');

            localStorage.setItem('aliceToken', data.token);
            setToken(data.token);
            setUser({ _id: data._id, username: data.username, email: data.email });
            router.push('/');
            setIsLoading(false); // Fin du chargement
            setIsLoggedIn(true); // Mettre à jour l'état de connexion
            // Si le socket n'est pas déjà connecté, on le connecte
            if (!socketRef.current) {
                console.log("AuthContext: Connexion du socket après connexion réussie.");
                const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5002", {
                    auth: { token: data.token },
                });
                newSocket.on('connect', () => {
                    console.log('Socket.IO: Connecté au serveur après connexion utilisateur!', newSocket.id);
                    socketRef.current = newSocket;
                    setIsSocketConnected(true);
                });
            }
            return { success: true };
        } catch (error: any) {
            console.error("AuthContext: Erreur de connexion:", error.message);
            setIsLoading(false); // Fin du chargement même en cas d'erreur
            setIsLoggedIn(false); // Mettre à jour l'état de connexion
            setUser(null); // Réinitialiser l'utilisateur
            // Si le socket est connecté, on le déconnecte
            if (socketRef.current) {
                console.log("AuthContext: Déconnexion du socket après échec de connexion.");
                socketRef.current.disconnect();
                socketRef.current = null;
                setIsSocketConnected(false);
            }
            return { success: false, message: error.message };
        }
    };

    const register = async (username: string, email: string, password: string): Promise<{ success: boolean; message?: string }> => {
        // ... (code de register)
        console.log("AuthContext: Tentative d'inscription...");
        try {
            if (!backendApiUrl) throw new Error("Backend URL non configuré");
            const response = await fetch(`${backendApiUrl}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password }),
            });
            const data: RegisterResponse = await response.json();
            if (!response.ok) throw new Error(data.message || "Échec de l'inscription");

            localStorage.setItem('aliceToken', data.token);
            setToken(data.token);
            setUser({ _id: data._id, username: data.username, email: data.email });
            router.push('/');
            console.log("AuthContext: Inscription réussie, utilisateur:", data.username);
            return { success: true };
        } catch (error: any) {
            console.error("AuthContext: Erreur d'inscription:", error.message);
            return { success: false, message: error.message };
        }
    };

    const contextValue: AuthContextType = {
        token,
        user,
        isLoggedIn: isLoggedIn,
        isLoading,
        serverError: undefined, // Vous pouvez gérer les erreurs de serveur ici si nécessaire
        socket: socketRef.current, // Utiliser la ref pour le socket
        login,
        register,
        logout: performLogout,
        fetchWithToken
    };

    console.log("AuthContext Rendu:", { isLoggedIn: contextValue.isLoggedIn, isLoading: contextValue.isLoading, user: contextValue.user?.username });

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

// Assurez-vous que AuthContext est exporté pour être utilisé par useAuth.tsx
export default AuthContext; // Si useAuth.tsx fait `import AuthContext from ...`
// OU
// export { AuthContext }; // Si useAuth.tsx fait `import { AuthContext } from ...`
// D'après votre hook, c'est `import AuthContext from ...` donc `export default AuthContext;` est correct.