import Button from "@mui/material/Button";
import { Link } from "react-router";

/**
 * Lien du menu de navigation.
 * actif : true si le lien correspond à la page affichée.
 */
function NavButton({ href, actif = false, children }) {
  return (
    <Button
      component={Link}
      to={href}
      aria-current={actif ? "page" : undefined}
      sx={{
        px: "14px",
        py: "7px",
        borderRadius: "8px",
        fontWeight: actif ? 600 : 500,
        color: actif ? "primary.main" : "text.primary",
        backgroundColor: actif ? "primary.light" : "transparent",
        "&:hover": { backgroundColor: "primary.light" },
      }}
    >
      {children}
    </Button>
  );
}

export default NavButton;
