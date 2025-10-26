import { Request, Response } from 'express';
import { createOrder } from './service';
export async function createOrderHandler(req: Request, res: Response){
  const payload = req.body;
  const result = await createOrder(payload);
  res.status(201).json(result);
}
// export named function expected by routes
export { createOrderHandler as createOrder };
