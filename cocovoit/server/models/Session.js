import sessions from '../data/dataSessions.json' with { type: 'json' };

export const Session = {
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
