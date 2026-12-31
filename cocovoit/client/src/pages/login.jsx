import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import { useSearchParams } from "react-router";
import Header from "../components/homepage/Header";

// À remplacer quand la durée de validité du token sera décidée
const DUREE_SESSION = "[DURÉE DU TOKEN]";

const DONNEES_RECUPEREES = [
  "Ton pseudo et ton avatar Discord (affichés sur tes trajets)",
  "Ton identifiant Discord, pour relier le site et le bot",
];

// Messages associés à /connexion?erreur=..., envoyés par le serveur
const MESSAGES_ERREUR = {
  refus: "Tu n’as pas autorisé la connexion avec Discord.",
  state: "La demande de connexion a expiré. Réessaie.",
  discord: "La connexion avec Discord a échoué. Réessaie dans un instant.",
};

function Login() {
  const [parametres] = useSearchParams();
  const messageErreur = MESSAGES_ERREUR[parametres.get("erreur")];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <CssBaseline />
      <Header />
      <Box
        component="main"
        sx={{
          // Prend toute la hauteur sous le bandeau pour centrer la carte
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          py: 4,
        }}
      >
        <Card
          variant="outlined"
          sx={{
            width: "100%",
            maxWidth: 460,
            p: { xs: "24px", sm: "36px" },
            borderColor: "divider",
            borderRadius: "16px",
          }}
        >
          <Typography variant="h1" sx={{ fontSize: 30, lineHeight: "36px" }}>
            Connexion
          </Typography>

          <Typography
            sx={{ mt: "8px", lineHeight: "25px", color: "text.secondary" }}
          >
            Aucun mot de passe à retenir : tu te connectes avec ton compte
            Discord de la promo.
          </Typography>

          {messageErreur && (
            <Alert severity="error" sx={{ mt: "18px" }}>
              {messageErreur}
            </Alert>
          )}

          {/* Vrai lien, sans Link : cette adresse appartient au serveur */}
          <Button
            variant="contained"
            size="large"
            fullWidth
            sx={{
              mt: "18px",
              backgroundColor: "#4752C4",
              "&:hover": { backgroundColor: "#3C45A5" },
            }}
            href="/api/auth/discord"
          >
            Continuer avec Discord
          </Button>

          <Box
            sx={{
              mt: "18px",
              p: "18px",
              borderRadius: "12px",
              backgroundColor: "#F1F5F9",
            }}
          >
            <Typography
              component="h2"
              sx={{ fontSize: 14, fontWeight: 600, lineHeight: "21px" }}
            >
              Ce que le site récupère
            </Typography>
            <Box
              component="ul"
              sx={{
                m: 0,
                p: 0,
                listStylePosition: "inside",
                fontSize: 14,
                lineHeight: "21px",
                color: "text.secondary",
              }}
            >
              {DONNEES_RECUPEREES.map((donnee) => (
                <Box component="li" key={donnee} sx={{ mt: "8px" }}>
                  {donnee}
                </Box>
              ))}
            </Box>
          </Box>

          <Typography
            sx={{
              mt: "18px",
              fontSize: 13,
              lineHeight: "19px",
              color: "text.secondary",
            }}
          >
            Tu seras redirigé vers Discord pour autoriser l’application, puis
            ramené ici. Ta session reste active {DUREE_SESSION}.
          </Typography>
        </Card>
      </Box>
    </Box>
  );
}

export default Login;
