import { Router } from 'express';
import { AuthRoutes } from '../modules/Auth/auth.routes';

const middlewareRoutes = Router();

const router = [
  {
    path: '/auth',
    routes: AuthRoutes,
  },
  // {
  //   path: '/users',
  //   routes: UserRoutes,
  // },
];

router.forEach((route) => middlewareRoutes.use(route.path, route.routes));

export default middlewareRoutes;
