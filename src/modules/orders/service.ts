import { publishToQueue } from '../../lib/queue-client';
export async function createOrder(payload: any){
  // validate order payload
  // persist into DB with status=created
  const orderId = 'ORD-123';
  await publishToQueue('orders', { orderId, payload });
  return { orderId, status: 'submitted' };
}
