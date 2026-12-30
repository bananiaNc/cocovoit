import { createTheme } from "@mui/material/styles";

const POLICE_TEXTE = '"Inter", "Roboto", "Helvetica", "Arial", sans-serif';
const POLICE_TITRE = `"Space Grotesk", ${POLICE_TEXTE}`;

const styleTitre = { fontFamily: POLICE_TITRE, fontWeight: 700 };

// Couleurs, polices et styles communs à tout le site, repris des maquettes
const theme = createTheme({
  palette: {
    primary: { main: "#1E3A8A", light: "#DBEAFE", dark: "#172E6E" },
    secondary: { main: "#C2410C", light: "#FFEDD5" },
    text: { primary: "#0F172A", secondary: "#475569" },
    divider: "#E2E8F0",
    background: { default: "#F8FAFC", paper: "#FFFFFF" },
  },
  typography: {
    fontFamily: POLICE_TEXTE,
    h1: styleTitre,
    h2: styleTitre,
    h3: styleTitre,
  },
  components: {
    // Style par défaut de tous les boutons
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          padding: "8px 17px",
          borderRadius: 10,
          fontSize: 15,
          fontWeight: 600,
          lineHeight: 1.6,
          textTransform: "none",
          whiteSpace: "nowrap",
          variants: [
            // Grand bouton : size="large"
            {
              props: { size: "large" },
              style: { padding: "13px 23px", fontSize: 16 },
            },
            // Bouton blanc avec une bordure : variant="outlined"
            {
              props: { variant: "outlined" },
              style: {
                color: "#0F172A",
                backgroundColor: "#FFFFFF",
                borderColor: "#CBD5E1",
                "&:hover": {
                  backgroundColor: "#F1F5F9",
                  borderColor: "#CBD5E1",
                },
              },
            },
            // La bordure compte dans la taille : on retire 1px de marge intérieure
            {
              props: { variant: "outlined", size: "large" },
              style: { padding: "12px 22px" },
            },
          ],
        },
      },
    },
  },
});

export default theme;
