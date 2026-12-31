import { useEffect, useState } from "react";
import { deconnecter, getMoi } from "../services/auth";
import { AuthContext } from "./AuthContext";

// Retient qui est connecté et le partage avec toute l'application
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const controleur = new AbortController();

    getMoi(controleur.signal)
      .then((resultat) => {
        setUser(resultat);
        setChargement(false);
      })
      .catch((erreur) => {
        if (controleur.signal.aborted) return;
        // Serveur injoignable : on affiche le site comme à un visiteur
        console.error(erreur);
        setChargement(false);
      });

    return () => controleur.abort();
  }, []);

  async function seDeconnecter() {
    try {
      await deconnecter();
      setUser(null);
    } catch (erreur) {
      // La session existe toujours : on laisse l'utilisateur affiché
      console.error(erreur);
    }
  }

  return (
    <AuthContext value={{ user, chargement, seDeconnecter }}>
      {children}
    </AuthContext>
  );
}

export default AuthProvider;
