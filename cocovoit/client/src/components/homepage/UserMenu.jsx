import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

// Adresse de la photo Discord, ou undefined si l'utilisateur n'en a pas
function urlAvatar({ discordId, avatar }) {
  if (!avatar) return undefined;
  return `https://cdn.discordapp.com/avatars/${discordId}/${avatar}.png?size=64`;
}

/**
 * Partie du bandeau réservée à l'utilisateur connecté.
 * Sans photo Discord, l'avatar affiche les deux premières lettres du pseudo.
 */
function UserMenu({ user, onDeconnexion }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        // Trait de séparation, inutile sur mobile où ce bloc passe à la ligne
        pl: { xs: 0, sm: "14px" },
        borderLeft: { xs: "none", sm: "1px solid" },
        borderColor: { sm: "divider" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Avatar
          src={urlAvatar(user)}
          alt=""
          sx={{
            width: 32,
            height: 32,
            fontSize: 12,
            fontWeight: 600,
            color: "secondary.main",
            backgroundColor: "secondary.light",
          }}
        >
          {user.username.slice(0, 2).toUpperCase()}
        </Avatar>
        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
          @{user.username}
        </Typography>
      </Box>

      <Button variant="outlined" onClick={onDeconnexion}>
        Déconnexion
      </Button>
    </Box>
  );
}

export default UserMenu;
