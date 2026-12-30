import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import Stack from "@mui/material/Stack";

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
        borderColor: "divider",
        borderRadius: "16px",
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 13,
            lineHeight: "18px",
            color: "text.secondary",
          }}
        >
          {formaterDate(date)}  {heure}
        </Typography>
        <Typography
          variant="h3"
          sx={{
            my: "4px",
            fontSize: 19,
            lineHeight: "25px",
          }}
        >
            <Stack direction="row">
                <Stack>
                    {villeDepart}
                </Stack>
                <Stack>
                    <ArrowRightAltIcon/>
                </Stack>
                <Stack>
                    {destination}
                </Stack>
            </Stack>
        </Typography>
        <Typography
          sx={{
            fontSize: 14,
            lineHeight: "20px",
            color: "text.secondary",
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
          fontSize: 14,
          fontWeight: 600,
          color: presqueComplet ? "secondary.main" : "primary.main",
          backgroundColor: presqueComplet ? "secondary.light" : "primary.light",
          "& .MuiChip-label": { px: "12px" },
        }}
      />
    </Card>
  );
}

export default CardTraject;
