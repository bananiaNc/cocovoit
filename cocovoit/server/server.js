import 'dotenv/config';
import express from 'express';

import userRoutes from './routes/userRoutes.js';
import trajectRoutes from './routes/trajectsRoutes.js'
import campusRoutes from './routes/campusRoutes.js';
import authRoutes from './routes/authRoutes.js';

const APP = express();
const PORT = process.env.PORT || 3000;
const TRAJECT_PATH = '/api/traject/';
const USER_PATH = '/api/user/';
const CAMPUS_PATH = '/api/campus/';
const AUTH_PATH = '/api/auth/';

APP.use(express.json());

// Branchement des routers + préfixes
APP.use(`${TRAJECT_PATH}`, trajectRoutes);
APP.use(`${USER_PATH}`, userRoutes);
APP.use(`${CAMPUS_PATH}`, campusRoutes);
APP.use(`${AUTH_PATH}`, authRoutes);

// Aucune route ne correspond
APP.use((req, res) => {
    res.status(404).json({ message: 'Route introuvable' });
});

// Gestion des erreurs (toujours en dernier, avec 4 paramètres)
// eslint-disable-next-line no-unused-vars
APP.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status >= 500) console.error(err);

    res.status(status).json({
        message: status >= 500 ? 'Erreur interne du serveur' : err.message,
        errors: err.errors
    });
});

APP.listen(PORT, () => {
    console.log(`Ecoute au port : ${PORT}`);
    console.log(`Trajets disponibles : http://localhost:${PORT}${TRAJECT_PATH}`);
    console.log(`Campus de destination disponible : http://localhost:${PORT}${CAMPUS_PATH}`);
    console.log(`Utilisateur disponible : http://localhost:${PORT}${USER_PATH}`);
})

