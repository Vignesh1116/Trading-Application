import { MongoMemoryServer } from 'mongodb-memory-server';

async function start() {
  const mongod = await MongoMemoryServer.create({
    instance: {
      port: 27017,
      ip: '127.0.0.1',
      dbName: 'signalist',
    },
  });

  console.log(`Local MongoDB running at: ${mongod.getUri()}`);

  const shutdown = async () => {
    await mongod.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((err) => {
  console.error('Failed to start local MongoDB:', err);
  process.exit(1);
});
