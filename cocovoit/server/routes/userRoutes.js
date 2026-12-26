import EXPRESS from 'express';
import * as userController from '../controller/userController.js';

const ROUTER = EXPRESS.Router();

ROUTER.get(`/`, userController.getAllUsers);

ROUTER.get(`/:id`, userController.getUserById);

ROUTER.post(`/`, userController.createUser);

ROUTER.patch(`/:id`, userController.modifyUserById);

ROUTER.delete(`/:id`, userController.deleteUserById);

export default ROUTER;