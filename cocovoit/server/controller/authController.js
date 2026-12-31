import { randomBytes } from 'node:crypto';
import { lireToken } from '../middleware/auth.js';
import { Session } from '../models/Session.js';
import { User } from '../models/User.js';
import { COOKIE_SESSION, lireCookie } from '../utils/cookies.js';

const URL_AUTORISATION = 'https://discord.com/oauth2/authorize';
const URL_TOKEN = 'https://discord.com/api/oauth2/token';
const URL_PROFIL = 'https://discord.com/api/users/@me';

// Adresse de redirection
const FRONT_URL = process.env.FRONT_URL || 'http://localhost:5173';

const COOKIE_STATE = 'oauth_state';
const DUREE_STATE = 10 * 60 * 1000; // 10 minutes

const OPTIONS_COOKIE = {
    httpOnly: true, // illisible par le js de la page
    sameSite: 'lax', // envoyé au retour de Discord, mais pas par les formulaires d'autres sites
    secure: process.env.NODE_ENV === 'production' // HTTPS obligatoire en production
};

// Appelle Discord et renvoie le JSON, ou lève une erreur si mauvaise réponse
const appelerDiscord = async (url, options) => {
    const reponse = await fetch(url, { ...options, signal: AbortSignal.timeout(10000) });
    if (!reponse.ok) throw new Error(`Discord a répondu ${reponse.status} sur ${url}`);
    return reponse.json();
};

const echangerCode = async (code) => {
    const { access_token } = await appelerDiscord(URL_TOKEN, {
        method: 'POST',
        // URLSearchParams envoie un formulaire : Discord refuse le JSON ici
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            code,
            redirect_uri: process.env.REDIRECT_URI,
            client_id: process.env.CLIENT_ID,
            client_secret: process.env.CLIENT_SECRET
        })
    });
    return access_token;
};

const lireProfil = (accessToken) =>
    appelerDiscord(URL_PROFIL, { headers: { Authorization: `Bearer ${accessToken}` } });

// GET /api/auth/discord
export const redirigerVersDiscord = (req, res) => {
    // Valeur aléatoire que Discord doit nous renvoyer telle quelle
    const state = randomBytes(32).toString('hex');
    res.cookie(COOKIE_STATE, state, { ...OPTIONS_COOKIE, maxAge: DUREE_STATE });

    const parametres = new URLSearchParams({
        response_type: 'code',
        client_id: process.env.CLIENT_ID,
        redirect_uri: process.env.REDIRECT_URI,
        scope: 'identify',
        state
    });
    res.redirect(`${URL_AUTORISATION}?${parametres}`);
};

// GET /api/auth/discord/callback
export const retourDiscord = async (req, res) => {
    const { code, state, error } = req.query;
    const stateAttendu = lireCookie(req, COOKIE_STATE);
    res.clearCookie(COOKIE_STATE, OPTIONS_COOKIE);

    // En cas de problème, on revient sur la page de connexion
    const echec = (raison) => res.redirect(`${FRONT_URL}/connexion?erreur=${raison}`);

    if (!stateAttendu || state !== stateAttendu) return echec('state');
    if (error || !code) return echec('refus');

    try {
        const accessToken = await echangerCode(code);
        const profil = await lireProfil(accessToken);

        const user = await User.connecterDiscord(profil);
        const session = await Session.create(user.id);

        res.cookie(COOKIE_SESSION, session.token, {
            ...OPTIONS_COOKIE,
            expires: new Date(session.expiration)
        });
        res.redirect(FRONT_URL);
    } catch (err) {
        console.error(err);
        echec('discord');
    }
};

// GET /api/auth/me (connexion requise : req.user vient du middleware)
export const getMoi = (req, res) => {
    // On choisit les champs pour ne pas envoyer tout l'utilisateur (email, age...)
    const { id, discordId, username, prenom, avatar } = req.user;
    res.status(200).json({ id, discordId, username, prenom, avatar });
};

// POST /api/auth/logout
export const deconnecter = async (req, res) => {
    const token = lireToken(req);
    if (token) await Session.remove(token);

    res.clearCookie(COOKIE_SESSION, OPTIONS_COOKIE);
    res.status(204).end();
};
