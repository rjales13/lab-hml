import { randomBytes } from 'node:crypto';
import { spawn, type ChildProcess } from 'node:child_process';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { languageTestUser, testUser } from './credentials';

async function main() {
  const mongo = await MongoMemoryReplSet.create({
    replSet: { count: 1, storageEngine: 'wiredTiger' },
  });
  let server: ChildProcess | undefined;
  let setupProcess: ChildProcess | undefined;
  let shuttingDown = false;

  async function shutdown(exitCode: number) {
    if (shuttingDown) return;
    shuttingDown = true;
    for (const child of [setupProcess, server]) {
      if (child?.pid && child.exitCode === null && child.signalCode === null) {
        child.kill('SIGTERM');
        await new Promise<void>((resolve) => child.once('close', () => resolve()));
      }
    }
    await mongo.stop();
    process.exit(exitCode);
  }

  async function runSetup(command: string, args: string[]) {
    const child = spawn(command, args, { stdio: 'inherit' });
    setupProcess = child;
    try {
      await new Promise<void>((resolve, reject) => {
        child.once('error', reject);
        child.once('close', (code, signal) => {
          if (code === 0) resolve();
          else reject(new Error(`${command} ${args.join(' ')} failed: ${signal ?? `exit code ${code}`}`));
        });
      });
    } finally {
      setupProcess = undefined;
    }
  }

  process.once('SIGINT', () => void shutdown(0));
  process.once('SIGTERM', () => void shutdown(0));

  try {
    process.env.DATABASE_URL = mongo.getUri('playwright');
    process.env.BETTER_AUTH_URL = 'http://127.0.0.1:3100';
    process.env.BETTER_AUTH_SECRET = randomBytes(32).toString('hex');

    await runSetup('npm', ['run', 'build:ci']);
    await runSetup('npx', ['prisma', 'db', 'push']);

    const { auth } = await import('../src/lib/auth');
    const { prisma } = await import('../src/lib/prisma');
    for (const user of [testUser, languageTestUser]) {
      await auth.api.signUpEmail({
        body: { ...user, name: 'Playwright Test' },
      });
      await prisma.user.update({
        where: { email: user.email },
        data: { role: 'admin' },
      });
    }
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
