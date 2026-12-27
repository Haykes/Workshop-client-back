import { execFileSync } from 'node:child_process';
import { test, expect } from '@playwright/test';

test('guest access to the OpenAPI document requires authentication', async ({ request }) => {
  const response = await request.get('/api/docs', {
    headers: { Accept: 'application/vnd.openapi+json' },
  });
  expect(response.status()).toBe(401);
});

test('the exported OpenAPI schema advertises the public field collection', () => {
  const document = execFileSync('php', [
    'bin/console', 'api:openapi:export', '--env=test', '--no-ansi', '--no-interaction',
  ], { encoding: 'utf8' });
  const schema = JSON.parse(document);
  expect(schema.openapi).toMatch(/^3\./);
  const fields = Object.keys(schema.paths).find(path => /\/fields$/.test(path));
  expect(fields).toBeDefined();
  expect(schema.paths[fields].get).toBeDefined();
});

test('unknown API routes return a 404', async ({ request }) => {
  const response = await request.get('/api/no-such-resource-for-smoke-test');
  expect(response.status()).toBe(404);
});
