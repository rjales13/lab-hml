import { randomBytes } from 'node:crypto';
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { testUser } from './credentials';

async function main() {
  const mongo = await MongoMemoryReplSet.create({
    replSet: { count: 1, storageEngine: 'wiredTiger' },
  });
  let server: ChildProcess | undefined;
  let shuttingDown = false;

  async function shutdown(exitCode: number) {
    if (shuttingDown) return;
    shuttingDown = true;
    if (server?.pid && server.exitCode === null && server.signalCode === null) {
      server.kill('SIGTERM');
      await new Promise<void>((resolve) => server?.once('exit', () => resolve()));
    }
    await mongo.stop();
    process.exit(exitCode);
  }

  process.once('SIGINT', () => void shutdown(0));
  process.once('SIGTERM', () => void shutdown(0));

  try {
    process.env.DATABASE_URL = mongo.getUri('playwright');
    process.env.BETTER_AUTH_URL = 'http://127.0.0.1:3100';
    process.env.BETTER_AUTH_SECRET = randomBytes(32).toString('hex');

    const build = spawnSync('npm', ['run', 'build:ci'], { stdio: 'inherit' });
    if (build.status !== 0) {
      throw new Error(`E2E build failed: ${build.error?.message ?? build.status}`);
    }

    const push = spawnSync('npx', ['prisma', 'db', 'push'], {
      stdio: 'inherit',
    });
    if (push.status !== 0) {
      throw new Error(`E2E database setup failed: ${push.error?.message ?? push.status}`);
    }

    const { auth } = await import('../src/lib/auth');
    const { prisma } = await import('../src/lib/prisma');
    await auth.api.signUpEmail({
      body: { ...testUser, name: 'Playwright Test' },
    });
    await prisma.user.update({
      where: { email: testUser.email },
      data: { role: 'admin' },
    });
    await prisma.$disconnect();

    server = spawn(
      'node',
      ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '3100'],
      { stdio: 'inherit', env: process.env }
    );
    server.once('error', (error) => {
      console.error('E2E server failed to start:', error);
      void shutdown(1);
    });
    server.once('exit', (code) => {
      if (!shuttingDown) void shutdown(code || 1);
    });
  } catch (error) {
    console.error('E2E setup failed:', error);
    await shutdown(1);
  }
}

void main();
