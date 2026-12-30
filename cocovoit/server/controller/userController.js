import { User } from '../models/User.js';

const introuvable = (id) => {
    const err = new Error(`Utilisateur ${id} introuvable`);
    err.status = 404;
    return err;
};

// GET /api/user
export const getAllUsers = async (req, res) => {
    res.status(200).json(await User.findAll());
};

// GET /api/user/:id
export const getUserById = async (req, res) => {
    const id = Number(req.params.id);
    const user = await User.findById(id);
    if (!user) throw introuvable(req.params.id);

    res.status(200).json(user);
};

// POST /api/user
export const createUser = async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).json(user);
};

// PATCH /api/user/:id
export const modifyUserById = async (req, res) => {
    const id = Number(req.params.id);
    const user = await User.update(id, req.body);
    if (!user) throw introuvable(req.params.id);

    res.status(200).json(user);
};

// DELETE /api/user/:id
export const deleteUserById = async (req, res) => {
    const id = Number(req.params.id);
    const supprime = await User.remove(id);
    if (!supprime) throw introuvable(req.params.id);

    res.status(204).end();
};
