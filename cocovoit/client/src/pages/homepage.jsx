import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import CssBaseline from "@mui/material/CssBaseline";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CardTraject from "../components/CardTraject";
import CardStep from "../components/homepage/CardStep";
import Header from "../components/homepage/Header";
import Presentation from "../components/homepage/Presentation";
import { getProchainsTrajets } from "../services/trajets";

const NOMBRE_TRAJETS = 3;

const ETAPES = [
  {
    titre: "Connecte-toi avec Discord",
    description:
      "Pas de mot de passe à créer : ton compte Discord de la promo suffit.",
  },
  {
    titre: "Propose ton trajet",
    description:
      "Jour, heure de départ, ville de départ et nombre de places libres. Tu peux le modifier ou le supprimer à tout moment.",
  },
  {
    titre: "Trouve une place",
    description:
      "Filtre la liste par ville et par jour, ou tape /[abc]-trajets sur Discord.",
  },
];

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
      <Box
        component="main"
        sx={{
          display: "flex",
          // Texte et cartes l'un sous l'autre sur petit écran
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          gap: { xs: 5, md: 8 },
          maxWidth: 1120,
          mx: "auto",
          px: { xs: 2, sm: 4 },
          py: { xs: 4, md: 8 },
        }}
      >
        <Box sx={{ flex: { md: 1.2 } }}>
          <Presentation />
        </Box>

        <Stack spacing="12px" sx={{ flex: { md: 1 }, minWidth: 0 }}>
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
      </Box>

      <Box
        component="section"
        sx={{
          maxWidth: 1120,
          mx: "auto",
          px: { xs: 2, sm: 4 },
          pt: "6px",
          pb: 8,
        }}
      >
        <Typography variant="h2" sx={{ mb: "25px", fontSize: 30 }}>
          Comment ça marche
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: "20px",
          }}
        >
          {ETAPES.map((etape, index) => (
            <CardStep
              key={etape.titre}
              numero={index + 1}
              titre={etape.titre}
              description={etape.description}
            />
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Homepage;
