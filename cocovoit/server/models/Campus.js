import campus from '../data/dataCampus.json' with { type: 'json' };

export const Campus = {
    async findAll() {
        return campus;
    },

    // Vérifie qu'un campus porte exactement ce nom
    existe(nom) {
        return campus.some((c) => c.campus === nom);
    }
};
