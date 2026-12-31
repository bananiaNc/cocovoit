import { randomBytes } from 'node:crypto';
import sessions from '../data/dataSessions.json' with { type: 'json' };

// À ajuster quand la durée de validité du token sera décidée
const DUREE_SESSION = 24 * 60 * 60 * 1000; // 24 heures

export const Session = {
    // Crée une session avec un token impossible à deviner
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

    async removeByUser(idUser) {
        for (let i = sessions.length - 1; i >= 0; i--) {
            if (sessions[i].idUser === idUser) sessions.splice(i, 1);
        }
    }
};
