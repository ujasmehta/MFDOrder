import amqp from 'amqplib';
export async function publishToQueue(queue: string, msg: any){
  const conn = await amqp.connect(process.env.RABBIT_URL || 'amqp://localhost');
  const ch = await conn.createChannel();
  await ch.assertQueue(queue, { durable: true });
  ch.sendToQueue(queue, Buffer.from(JSON.stringify(msg)), { persistent: true });
  await ch.close();
  await conn.close();
}
