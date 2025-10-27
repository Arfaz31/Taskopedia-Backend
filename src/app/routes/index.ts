import { Router } from 'express';
import { AuthRoutes } from '../modules/Auth/auth.routes';
import { UserRoutes } from '../modules/User/user.routes';
import { AdminRoutes } from '../modules/Admin/admin.routes';
import { CustomersRoutes } from '../modules/Customers/customers.route';

const middlewareRoutes = Router();

const router = [
  {
    path: '/auth',
    routes: AuthRoutes,
  },
  {
    path: '/users',
    routes: UserRoutes,
  },
  {
    path: '/admins',
    routes: AdminRoutes,
  },
  {
    path: '/customers',
    routes: CustomersRoutes,
  },
];

router.forEach((route) => middlewareRoutes.use(route.path, route.routes));

export default middlewareRoutes;
