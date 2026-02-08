import { FastifyInstance } from 'fastify';
import vehicleController from '../controllers/vehicle.controller';
import fastifyPlugin from 'fastify-plugin';

async function vehicleRoute(fastify: FastifyInstance) {
  await fastify.register(vehicleController);
}

export default fastifyPlugin(vehicleRoute, { name: 'vehicle-route' });