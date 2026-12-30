import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";

// Couleurs reprises des maquettes
const TEXTE = "#0F172A";
const TEXTE_SECONDAIRE = "#475569";
const BORDURE = "#E2E8F0";

const POLICE_TEXTE = '"Inter", "Roboto", "Helvetica", "Arial", sans-serif';
const POLICE_TITRE = `"Space Grotesk", ${POLICE_TEXTE}`;

// Transforme "2026-11-23" en "Lun. 23 nov."
function formaterDate(date) {
  const texte = new Date(`${date}T00:00`).toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

/**
 * Carte qui résume un trajet, comme sur la page d'accueil.
 * trajet : { date, heure, villeDepart, destination, conducteur, places }
 * avec date au format "AAAA-MM-JJ" et heure au format "HH:MM".
 */
function CardTraject({ trajet }) {
  const { date, heure, villeDepart, destination, conducteur, places } = trajet;

  // La pastille passe en orange quand il reste une place ou moins
  const presqueComplet = places <= 1;

  return (
    <Card
      variant="outlined"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        p: "19px",
        borderColor: BORDURE,
        borderRadius: "16px",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontFamily: POLICE_TEXTE,
            fontSize: 13,
            lineHeight: "18px",
            letterSpacing: 0,
            color: TEXTE_SECONDAIRE,
          }}
        >
          {formaterDate(date)} · {heure}
        </Typography>
        <Typography
          component="h3"
          sx={{
            my: "4px",
            fontFamily: POLICE_TITRE,
            fontSize: 19,
            fontWeight: 700,
            lineHeight: "25px",
            letterSpacing: 0,
            color: TEXTE,
          }}
        >
          {villeDepart} → {destination}
        </Typography>
        <Typography
          sx={{
            fontFamily: POLICE_TEXTE,
            fontSize: 14,
            lineHeight: "20px",
            letterSpacing: 0,
            color: TEXTE_SECONDAIRE,
          }}
        >
          avec {conducteur}
        </Typography>
      </Box>

      <Chip
        label={`${places} ${places > 1 ? "places" : "place"}`}
        sx={{
          flexShrink: 0,
          height: 30,
          borderRadius: "15px",
          fontFamily: POLICE_TEXTE,
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: 0,
          color: presqueComplet ? "#C2410C" : "#1E3A8A",
          backgroundColor: presqueComplet ? "#FFEDD5" : "#DBEAFE",
          "& .MuiChip-label": { px: "12px" },
        }}
      />
    </Card>
  );
}

export default CardTraject;
