import users from '../data/dataUser.json' with { type: 'json' };
import { Trajets } from './Trajets.js';
import { Session } from './Session.js';

const FORMAT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const texteValide = (valeur) =>
    typeof valeur === 'string' && valeur.trim().length > 0 && valeur.length <= 50;

export const User = {
    async findAll() {
        return users;
    },

    async findById(id) {
        return users.find((u) => u.id === id);
    },

    verify(data = {}) {
        const { nom, prenom, username, age, email } = data;
        const errors = [];

        if (!texteValide(nom)) errors.push('Nom incorrect');
        if (!texteValide(prenom)) errors.push('Prénom incorrect');
        if (!texteValide(username)) errors.push("Nom d'utilisateur incorrect");
        if (!Number.isInteger(age) || age < 0 || age > 120) errors.push('Age incorrect');
        if (typeof email !== 'string' || !FORMAT_EMAIL.test(email)) errors.push('Email incorrect');

        if (errors.length > 0) {
            const err = new Error("Données de l'utilisateur invalides");
            err.status = 400;
            err.errors = errors;
            throw err;
        }

        return { nom, prenom, username, age, email };
    },

    async create(data) {
        const valide = User.verify(data);
        const id = Math.max(0, ...users.map((u) => u.id)) + 1;
        const user = { id, ...valide };
        users.push(user);
        return user;
    },

    // Retrouve l'utilisateur lié à ce compte Discord, ou le crée à sa première connexion
    async connecterDiscord(profil) {
        const { id: discordId, username, global_name, avatar } = profil;

        const existant = users.find((u) => u.discordId === discordId);
        // Le pseudo et l'avatar ont pu changer depuis la dernière connexion
        if (existant) return Object.assign(existant, { username, avatar });

        const id = Math.max(0, ...users.map((u) => u.id)) + 1;
        const user = { id, discordId, username, prenom: global_name ?? username, avatar };
        users.push(user);
        return user;
    },

    async update(id, data) {
        const user = users.find((u) => u.id === id);
        if (!user) return null;
        // On vérifie l'objet complet : l'existant + les modifications
        const valide = User.verify({ ...user, ...data });
        return Object.assign(user, valide);
    },

    async remove(id) {
        const index = users.findIndex((u) => u.id === id);
        if (index === -1) return false;
        // On supprime aussi ce qui dépend de l'utilisateur
        await Trajets.removeByConducteur(id);
        await Session.removeByUser(id);
        users.splice(index, 1);
        return true;
    }
};
