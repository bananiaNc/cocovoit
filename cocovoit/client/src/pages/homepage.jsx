import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import CssBaseline from "@mui/material/CssBaseline";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CardTraject from "../components/CardTraject";
import Header from "../components/homepage/Header";
import { getProchainsTrajets } from "../services/trajets";

const NOMBRE_TRAJETS = 3;

function Homepage() {
  const [trajets, setTrajets] = useState([]);
  // "chargement", "ok" ou "erreur"
  const [statut, setStatut] = useState("chargement");

  useEffect(() => {
    // Annule l'appel si on quitte la page avant la réponse
    const controleur = new AbortController();

    getProchainsTrajets(NOMBRE_TRAJETS, controleur.signal)
      .then((resultat) => {
        setTrajets(resultat);
        setStatut("ok");
      })
      .catch((erreur) => {
        if (controleur.signal.aborted) return;
        console.error(erreur);
        setStatut("erreur");
      });

    return () => controleur.abort();
  }, []);

  return (
    <>
      <CssBaseline />
      <Header pageActive="accueil" />
      <Stack
        component="main"
        spacing="12px"
        sx={{ maxWidth: 452, mx: "auto", mt: 4, px: { xs: 2, sm: 0 } }}
      >
        {statut === "chargement" && (
          <CircularProgress
            aria-label="Chargement des trajets"
            sx={{ alignSelf: "center" }}
          />
        )}
        {statut === "erreur" && (
          <Alert severity="error">Impossible de charger les trajets.</Alert>
        )}
        {statut === "ok" && trajets.length === 0 && (
          <Typography sx={{ textAlign: "center" }}>
            Aucun trajet à venir pour le moment.
          </Typography>
        )}
        {trajets.map((trajet) => (
          <CardTraject key={trajet.id} trajet={trajet} />
        ))}
      </Stack>
    </>
  );
}

export default Homepage;
