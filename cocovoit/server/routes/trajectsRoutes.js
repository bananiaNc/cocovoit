import EXPRESS from 'express';
import * as trajectController from '../controller/trajectController.js';
import { connexionRequise } from '../middleware/auth.js';

const ROUTER = EXPRESS.Router();

ROUTER.get(`/`, trajectController.getAllTrajects);

ROUTER.get(`/:id`, trajectController.getTrajectById);

ROUTER.post(`/`, connexionRequise, trajectController.createTraject);

ROUTER.patch(`/:id`, trajectController.modifyTrajectById);

ROUTER.delete(`/:id`, trajectController.deleteTrajectById);

export default ROUTER;