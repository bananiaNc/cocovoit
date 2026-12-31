const URL_AUTH = "/api/auth";

// Renvoie l'utilisateur connecté, ou null si personne n'est connecté
export async function getMoi(signal) {
  const reponse = await fetch(`${URL_AUTH}/me`, { signal });
  // 401 n'est pas une panne : le visiteur n'a pas de session valide
  if (reponse.status === 401) return null;
  if (!reponse.ok) throw new Error(`Erreur ${reponse.status} sur /me`);
  return reponse.json();
}

export async function deconnecter() {
  const reponse = await fetch(`${URL_AUTH}/logout`, { method: "POST" });
  if (!reponse.ok) throw new Error(`Erreur ${reponse.status} sur /logout`);
}
