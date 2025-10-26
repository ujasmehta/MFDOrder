import { Router } from 'express';
import { createOrder } from '../modules/orders/controller';
const router = Router();
router.post('/', createOrder);
export default router;
