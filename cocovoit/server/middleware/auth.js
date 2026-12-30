import { Session } from '../models/Session.js';
import { User } from '../models/User.js';

const nonConnecte = (message) => {
    const err = new Error(message);
    err.status = 401;
    return err;
};

// Lit le token dans l'en-tête "Authorization: Bearer <token>"
const lireToken = (req) => {
    const [type, token] = (req.headers.authorization ?? '').split(' ');
    return type === 'Bearer' ? token : undefined;
};

// Bloque la requête sans session valide, sinon place l'utilisateur dans req.user
export const connexionRequise = async (req, res, next) => {
    const token = lireToken(req);
    if (!token) throw nonConnecte('Connexion requise');

    const session = await Session.findValide(token);
    const user = session && await User.findById(session.idUser);
    if (!user) throw nonConnecte('Session invalide ou expirée');

    req.user = user;
    next();
};
