import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GET, POST } from './route';

const { authHandler } = vi.hoisted(() => ({
  authHandler: vi.fn<(request: Request) => Promise<Response>>(),
}));

vi.mock('@/lib/auth', () => ({
  auth: {
    handler: authHandler,
  },
}));

describe('auth route handlers', () => {
  beforeEach(() => {
    authHandler.mockReset();
  });

  it.each([
    ['GET', GET],
    ['POST', POST],
  ] as const)('forwards %s requests to Better Auth', async (method, handler) => {
    const request = new Request('http://localhost/api/auth/sign-in/email', {
      method,
      ...(method === 'POST'
        ? {
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ email: 'user@example.com' }),
          }
        : {}),
    });
    const authResponse = new Response('auth response', {
      status: 201,
      headers: { 'content-type': 'text/plain' },
    });
    authHandler.mockResolvedValue(authResponse);

    const response = await handler(request);

    expect(authHandler).toHaveBeenCalledOnce();
    expect(authHandler).toHaveBeenCalledWith(request);
    expect(response).toBe(authResponse);
    expect(response.status).toBe(201);
    expect(response.headers.get('content-type')).toBe('text/plain');
    expect(await response.text()).toBe('auth response');
  });
});
