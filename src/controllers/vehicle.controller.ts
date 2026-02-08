import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { Vehicle } from '../models/vehicle.model';
import {
  getAllVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} from '../services/vehicle.service';

async function vehicleController(fastify: FastifyInstance) {
  // GET all vehicles
  fastify.get('/vehicles', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const vehicles = await getAllVehicles();
      reply.send(vehicles);
    } catch (error) {
      console.error('Error in GET /vehicles:', error);
      reply.status(500).send({ message: 'Failed to fetch vehicles' });
    }
  });

  // GET vehicle by ID
  fastify.get('/vehicles/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    try {
      const vehicle = await getVehicleById(id);
      if (!vehicle) {
        reply.status(404).send({ message: 'Vehicle not found' });
        return;
      }
      reply.send(vehicle);
    } catch (error) {
      console.error('Error in GET /vehicles/:id:', error);
      reply.status(500).send({ message: 'Failed to fetch vehicle' });
    }
  });

  // POST a new vehicle
  fastify.post('/vehicles', async (request: FastifyRequest<{ Body: Vehicle }>, reply: FastifyReply) => {
    try {
      const vehicle = await createVehicle(request.body);
      reply.status(201).send(vehicle); // 201 Created
    } catch (error) {
      console.error('Error in POST /vehicles:', error);
      reply.status(500).send({ message: 'Failed to create vehicle' });
    }
  });

  // PUT (update) an existing vehicle
  fastify.put(
    '/vehicles/:id',
    async (request: FastifyRequest<{ Params: { id: string }; Body: Vehicle }>, reply: FastifyReply) => {
      const { id } = request.params;
      try {
        const updatedVehicle = await updateVehicle(id, request.body);
        if (!updatedVehicle) {
          reply.status(404).send({ message: 'Vehicle not found' });
          return;
        }
        reply.send(updatedVehicle);
      } catch (error) {
        console.error('Error in PUT /vehicles/:id:', error);
        reply.status(500).send({ message: 'Failed to update vehicle' });
      }
    },
  );

  // DELETE a vehicle
  fastify.delete('/vehicles/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    try {
      const deleted = await deleteVehicle(id);
      if (!deleted) {
        reply.status(404).send({ message: 'Vehicle not found' });
          return;
        }
        reply.status(204).send(); // 204 No Content (successful deletion)
      } catch (error) {
        console.error('Error in DELETE /vehicles/:id:', error);
        reply.status(500).send({ message: 'Failed to delete vehicle' });
      }
    }
  );
}

export default vehicleController;