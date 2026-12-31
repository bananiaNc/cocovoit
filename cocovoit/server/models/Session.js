import { randomBytes } from 'node:crypto';
import sessions from '../data/dataSessions.json' with { type: 'json' };

const DUREE_SESSION = 24 * 60 * 60 * 1000;

export const Session = {
    // Crée une session
    async create(idUser) {
        const session = {
            token: randomBytes(32).toString('hex'),
            idUser,
            expiration: new Date(Date.now() + DUREE_SESSION).toISOString()
        };
        sessions.push(session);
        return session;
    },

    // Renvoie la session si le token existe et n'a pas expiré
    async findValide(token) {
        return sessions.find((s) => s.token === token && Date.parse(s.expiration) > Date.now());
    },

    // Supprime une session : son token est refusé dès la requête suivante
    async remove(token) {
        const index = sessions.findIndex((s) => s.token === token);
        if (index !== -1) sessions.splice(index, 1);
    },

    async removeByUser(idUser) {
        for (let i = sessions.length - 1; i >= 0; i--) {
            if (sessions[i].idUser === idUser) sessions.splice(i, 1);
        }
    }
};
