import trajets from "../data/dataTrajects.json" with { type: "json" };
import { Campus } from "./Campus.js";

const FORMAT_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/;

const dateValide = (valeur) => {
    if (typeof(valeur) !== 'string' || !FORMAT_DATE.test(valeur)) return false;

    // Refuse les dates qui n'existent pas (ex : 30 février)
    const date = new Date(`${valeur}Z`);
    if (Number.isNaN(date.getTime())) return false;
    return date.toISOString().slice(0, 19) === valeur;
};

export const Trajets = {
    async findAll() {
        return trajets;
    },

    async findById(id) {
        return trajets.find((t) => t.id === id);
    },

    verify(data = {}) {
        const { adresseDepart, campusArrivee, heureDepart, heureArrivee, place } = data;
        const errors = [];

        if (typeof(adresseDepart) !== "string" || adresseDepart.trim().length === 0 || adresseDepart.length > 100)
            errors.push("Adresse départ incorrecte");
        // La destination est le nom d'un campus (ex : "Poitiers - Futuroscope")
        if (!Campus.existe(campusArrivee))
            errors.push("Destination incorrecte : campus inconnu");
        if (!dateValide(heureDepart))
            errors.push("Heure départ incorrecte");
        if (!dateValide(heureArrivee))
            errors.push("Heure arrivée incorrecte");
        if (dateValide(heureDepart) && dateValide(heureArrivee) && heureArrivee <= heureDepart)
            errors.push("L'arrivée doit être après le départ");
        if (!Number.isInteger(place) || place < 0)
            errors.push("Nombre de places incorrect");

        if (errors.length > 0) {
            const err = new Error("Données du trajet invalides");
            err.status = 400;
            err.errors = errors;
            throw err;
        }

        return { adresseDepart, campusArrivee, heureDepart, heureArrivee, place };
    },

    async create(data, idConducteur) {
        const valide = Trajets.verify(data);
        const id = Math.max(0, ...trajets.map((t) => t.id)) + 1;
        const trajet = { id, idConducteur, ...valide };
        trajets.push(trajet);
        return trajet;
    },

    async update(id, data) {
        const trajet = trajets.find((t) => t.id === id);
        if (!trajet) return null;
        // On vérifie l'objet complet : l'existant + les modifications
        const valide = Trajets.verify({ ...trajet, ...data });
        return Object.assign(trajet, valide);
    },

    async remove(id) {
        const index = trajets.findIndex((t) => t.id === id);
        if (index === -1) return false;
        trajets.splice(index, 1);
        return true;
    },

    // Supprime tous les trajets d'un conducteur
    async removeByConducteur(idConducteur) {
        for (let i = trajets.length - 1; i >= 0; i--) {
            if (trajets[i].idConducteur === idConducteur) trajets.splice(i, 1);
        }
    }
};
