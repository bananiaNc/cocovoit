import { createContext, use } from "react";

export const AuthContext = createContext(null);

// Donne accès à { user, chargement, seDeconnecter } dans n'importe quel composant
export function useAuth() {
  return use(AuthContext);
}
