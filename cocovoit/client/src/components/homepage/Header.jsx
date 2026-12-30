import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";

// Couleurs reprises des maquettes
const BLEU = "#1E3A8A";
const BLEU_CLAIR = "#DBEAFE";
const TEXTE = "#0F172A";
const BORDURE = "#E2E8F0";

// Liens de navigation affichés à gauche du bouton de connexion
const LIENS = [
  { id: "accueil", label: "Accueil", href: "/" },
  { id: "trajets", label: "Trajets", href: "/trajets" },
];

// Style commun aux trois boutons
const styleBouton = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  fontSize: 15,
  lineHeight: 1.6,
  letterSpacing: 0,
  textTransform: "none",
  whiteSpace: "nowrap",
};

/**
 * Bandeau commun à la plupart des pages.
 * pageActive : id du lien à mettre en évidence ("accueil", "trajets"),
 * à ne pas renseigner si aucun lien ne correspond à la page.
 */
function Header({ pageActive }) {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#FFFFFF",
        color: TEXTE,
        borderBottom: `1px solid ${BORDURE}`,
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: { xs: 68, sm: 68 },
          px: { xs: 2, sm: 4 },
          justifyContent: "space-between",
          // Sur petit écran, les boutons passent sous le logo
          flexWrap: { xs: "wrap", sm: "nowrap" },
        }}
      >
        <Box
          component="a"
          href="/"
          aria-label="cocovoit, retour à l'accueil"
          sx={{ display: "flex" }}
        >
          {/* La marge négative compense le blanc présent dans l'image */}
          <Box
            component="img"
            src="/logo_officiel.png"
            alt=""
            sx={{ height: 62, ml: "-12px" }}
          />
        </Box>

        <Box
          component="nav"
          aria-label="Navigation principale"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            pb: { xs: 1.5, sm: 0 },
          }}
        >
          {LIENS.map((lien) => {
            const actif = lien.id === pageActive;
            return (
              <Button
                key={lien.id}
                href={lien.href}
                aria-current={actif ? "page" : undefined}
                sx={{
                  ...styleBouton,
                  px: "14px",
                  py: "7px",
                  borderRadius: "8px",
                  fontWeight: actif ? 600 : 500,
                  color: actif ? BLEU : TEXTE,
                  backgroundColor: actif ? BLEU_CLAIR : "transparent",
                  "&:hover": { backgroundColor: BLEU_CLAIR },
                }}
              >
                {lien.label}
              </Button>
            );
          })}

          <Button
            href="/connexion"
            variant="contained"
            disableElevation
            sx={{
              ...styleBouton,
              px: "17px",
              py: "8px",
              borderRadius: "10px",
              fontWeight: 600,
              color: "#FFFFFF",
              backgroundColor: BLEU,
              "&:hover": { backgroundColor: "#172E6E" },
            }}
          >
            Se connecter
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
