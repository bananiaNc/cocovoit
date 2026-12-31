import EXPRESS from 'express';
import * as authController from '../controller/authController.js';

const ROUTER = EXPRESS.Router();

ROUTER.get(`/discord`, authController.redirigerVersDiscord);

ROUTER.get(`/discord/callback`, authController.retourDiscord);

export default ROUTER;
