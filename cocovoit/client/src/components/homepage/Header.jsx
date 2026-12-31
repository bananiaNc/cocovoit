import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import NavButton from "./NavButton";
import UserMenu from "./UserMenu";

// Liens de navigation affichés à tout le monde
const LIENS = [
  { id: "accueil", label: "Accueil", href: "/" },
  { id: "trajets", label: "Trajets", href: "/trajets" },
];

// Lien ajouté quand l'utilisateur est connecté
const LIEN_MODIFIER = {
  id: "modifier",
  label: "Modifier",
  href: "/mes-trajets",
};

/**
 * Bandeau commun à la plupart des pages.
 * pageActive : id du lien à mettre en évidence ("accueil", "trajets", "modifier"),
 * à ne pas renseigner si aucun lien ne correspond à la page.
 */
function Header({ pageActive }) {
  const { user, chargement, seDeconnecter } = useAuth();
  const liens = user ? [...LIENS, LIEN_MODIFIER] : LIENS;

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
          component={Link}
          to="/"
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
            flexWrap: { xs: "wrap", sm: "nowrap" },
            gap: "6px",
            pb: { xs: 1.5, sm: 0 },
          }}
        >
          {liens.map((lien) => (
            <NavButton
              key={lien.id}
              href={lien.href}
              actif={lien.id === pageActive}
            >
              {lien.label}
            </NavButton>
          ))}

          {user && <UserMenu user={user} onDeconnexion={seDeconnecter} />}
          {/* On attend la réponse du serveur avant de proposer la connexion */}
          {!user && !chargement && (
            <Button component={Link} to="/connexion" variant="contained">
              Se connecter
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
