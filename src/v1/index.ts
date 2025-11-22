import { Router } from 'express';

import AuthMiddleware from '../middlewares/auth';
import * as AuthController from './controllers/auth';
import * as UserController from './controllers/user';

const router = Router();

router.post('/auth/login', AuthController.login);
router.post('/auth/signup', AuthController.signup);

router.get('/user/me', [AuthMiddleware], UserController.me);
router.get('/user/all', [AuthMiddleware], UserController.all);

export default router;
