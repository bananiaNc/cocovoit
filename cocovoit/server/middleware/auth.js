import { Session } from '../models/Session.js';
import { User } from '../models/User.js';
import { COOKIE_SESSION, lireCookie } from '../utils/cookies.js';

const nonConnecte = (message) => {
    const err = new Error(message);
    err.status = 401;
    return err;
};

export const lireToken = (req) => {
    const [type, token] = (req.headers.authorization ?? '').split(' ');
    return type === 'Bearer' ? token : lireCookie(req, COOKIE_SESSION);
};

export const connexionRequise = async (req, res, next) => {
    const token = lireToken(req);
    if (!token) throw nonConnecte('Connexion requise');

    const session = await Session.findValide(token);
    const user = session && await User.findById(session.idUser);
    if (!user) throw nonConnecte('Session invalide ou expirée');

    req.user = user;
    next();
};
