import Fastify from 'fastify';
import { FastifyInstance } from 'fastify';
import vehicleRoute from './routes/vehicle.route';

async function createApp(): Promise<FastifyInstance> {
  const fastify = Fastify({
    logger: true, // Enable logger
  });

  // Register Routes
  await fastify.register(vehicleRoute);

  fastify.setErrorHandler((error, request, reply) => {
    fastify.log.error(error);
    reply.status(500).send({ message: 'Internal Server Error' });
  });

  return fastify;
}

export default createApp;