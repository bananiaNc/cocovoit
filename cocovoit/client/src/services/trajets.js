const URL_TRAJETS = "/api/traject";

// Appelle l'API et renvoie le JSON, ou lève une erreur si la réponse est mauvaise
async function getJson(url, signal) {
  const reponse = await fetch(url, { signal });
  if (!reponse.ok) throw new Error(`Erreur ${reponse.status} sur ${url}`);
  return reponse.json();
}

// "8 Rue Carnot, 86000 Poitiers" devient "Poitiers"
function extraireVille(adresse) {
  const resultat = adresse.match(/\d{5}\s+(.+)$/);
  return resultat ? resultat[1] : adresse;
}

// Passe du format de l'API au format attendu par CardTraject
function versCarte(trajet) {
  const [date, heure] = trajet.heureDepart.split("T");
  return {
    id: trajet.id,
    date,
    heure: heure.slice(0, 5),
    villeDepart: extraireVille(trajet.adresseDepart),
    destination: trajet.campusArrivee,
    conducteur: trajet.conducteur?.prenom ?? "un conducteur inconnu",
    places: trajet.place,
  };
}

/**
 * Renvoie les prochains trajets qui ont encore de la place,
 * du plus proche au plus lointain.
 */
export async function getProchainsTrajets(nombre, signal) {
  const trajets = await getJson(URL_TRAJETS, signal);
  const maintenant = new Date();

  const prochains = trajets
    .filter((t) => t.place > 0 && new Date(t.heureDepart) >= maintenant)
    .sort((a, b) => new Date(a.heureDepart) - new Date(b.heureDepart))
    .slice(0, nombre);

  // La liste ne contient que l'id du conducteur : son prénom est dans le détail
  const details = await Promise.all(
    prochains.map((t) => getJson(`${URL_TRAJETS}/${t.id}`, signal)),
  );

  return details.map(versCarte);
}
