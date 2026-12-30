import { Campus } from '../models/Campus.js';

// GET /api/campus
export const getAllCampus = async (req, res) => {
    res.status(200).json(await Campus.findAll());
};
