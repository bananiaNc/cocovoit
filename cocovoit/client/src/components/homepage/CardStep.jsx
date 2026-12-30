import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

/**
 * Carte qui décrit une étape de la section "Comment ça marche".
 * numero : numéro affiché dans la pastille orange.
 */
function CardStep({ numero, titre, description }) {
  return (
    <Card
      variant="outlined"
      sx={{ p: "24px", borderColor: "divider", borderRadius: "16px" }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 36,
          height: 36,
          borderRadius: "10px",
          fontWeight: 600,
          color: "secondary.main",
          backgroundColor: "secondary.light",
        }}
      >
        {numero}
      </Box>

      <Typography
        component="h3"
        sx={{ my: "12px", fontSize: 18, fontWeight: 600, lineHeight: "29px" }}
      >
        {titre}
      </Typography>

      <Typography sx={{ lineHeight: "25px", color: "text.secondary" }}>
        {description}
      </Typography>
    </Card>
  );
}

export default CardStep;
