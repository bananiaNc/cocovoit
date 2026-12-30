import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import NavButton from "./NavButton";

// Liens de navigation affichés à gauche du bouton de connexion
const LIENS = [
  { id: "accueil", label: "Accueil", href: "/" },
  { id: "trajets", label: "Trajets", href: "/trajets" },
];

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
        backgroundColor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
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
          aria-label="retour à l'accueil"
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
          {LIENS.map((lien) => (
            <NavButton
              key={lien.id}
              href={lien.href}
              actif={lien.id === pageActive}
            >
              {lien.label}
            </NavButton>
          ))}

          <Button href="/connexion" variant="contained">
            Se connecter
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
