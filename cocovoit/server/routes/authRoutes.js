import EXPRESS from 'express';
import * as authController from '../controller/authController.js';
import { connexionRequise } from '../middleware/auth.js';

const ROUTER = EXPRESS.Router();

ROUTER.get(`/discord`, authController.redirigerVersDiscord);

ROUTER.get(`/discord/callback`, authController.retourDiscord);

ROUTER.get(`/me`, connexionRequise, authController.getMoi);

ROUTER.post(`/logout`, authController.deconnecter);

export default ROUTER;
