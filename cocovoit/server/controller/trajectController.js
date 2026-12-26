import { Trajets } from '../models/Trajets.js';

const introuvable = (id) => {
    const err = new Error(`Trajet ${id} introuvable`);
    err.status = 404;
    return err;
};

// GET /api/traject
export const getAllTrajects = async (req, res) => {
    res.status(200).json(await Trajets.findAll());
};

// GET /api/traject/:id
export const getTrajectById = async (req, res) => {
    const id = Number(req.params.id);
    const trajet = await Trajets.findById(id);
    if (!trajet) throw introuvable(req.params.id);

    res.status(200).json(trajet);
};

// POST /api/traject
export const createTraject = async (req, res) => {
    const trajet = await Trajets.create(req.body);
    res.status(201).json(trajet);
};

// PATCH /api/traject/:id
export const modifyTrajectById = async (req, res) => {
    const id = Number(req.params.id);
    const trajet = await Trajets.update(id, req.body);
    if (!trajet) throw introuvable(req.params.id);

    res.status(200).json(trajet);
};

// DELETE /api/traject/:id
export const deleteTrajectById = async (req, res) => {
    const id = Number(req.params.id);
    const supprime = await Trajets.remove(id);
    if (!supprime) throw introuvable(req.params.id);

    res.status(204).end();
};
