import EXPRESS from 'express';
import * as campusController from '../controller/campusController.js';

const ROUTER = EXPRESS.Router();

ROUTER.get(`/`, campusController.getAllCampus);

export default ROUTER;
