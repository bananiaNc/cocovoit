import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Link } from "react-router";

// Texte de présentation du site, affiché à côté des prochains trajets
function Presentation() {
  return (
    <Box>
      <Typography
        sx={{
          fontSize: 14,
          fontWeight: 600,
          lineHeight: "21px",
          textTransform: "uppercase",
          color: "secondary.main",
        }}
      >
        Covoiturage de la promo
      </Typography>

      <Typography
        variant="h1"
        sx={{
          mt: "20px",
          fontSize: { xs: 36, sm: 52 },
          lineHeight: { xs: "40px", sm: "55px" },
        }}
      >
        Venir en cours à plusieurs, c’est plus simple.
      </Typography>

      <Typography
        sx={{
          mt: "20px",
          maxWidth: 540,
          fontSize: 18,
          lineHeight: "29px",
          color: "text.secondary",
        }}
      >
        Tu as une voiture et des places libres ? Propose ton trajet. Tu cherches
        une place ? Filtre les trajets par ville et par jour. Tout se fait aussi
        depuis le bot Discord de la promo.
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "12px", mt: "28px" }}>
        <Button
          component={Link}
          to="/trajets"
          variant="contained"
          size="large"
        >
          Voir les trajets
        </Button>
        <Button
          component={Link}
          to="/mes-trajets/nouveau"
          variant="outlined"
          size="large"
        >
          Proposer un trajet
        </Button>
      </Box>
    </Box>
  );
}

export default Presentation;
