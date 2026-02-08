import dotenv from 'dotenv';
import createApp from './app';

dotenv.config();

const port = process.env.PORT || 3000;

async function startServer() {
  try {
    const fastify = await createApp();
    await fastify.listen({ port: +port, host: '0.0.0.0' });
    console.log(`Server listening on port ${port}`);
  } catch (err) {
    console.error('Error starting server:', err);
    process.exit(1);
  }
}

startServer();