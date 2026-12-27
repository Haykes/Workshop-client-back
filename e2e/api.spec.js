import { test, expect } from '@playwright/test';

test('the local API advertises operations in its OpenAPI document', async ({ request }) => {
  const response = await request.get('/api/docs', {
    headers: { Accept: 'application/vnd.openapi+json' },
  });
  expect(response.status()).toBe(200);
  const schema = await response.json();
  expect(schema.openapi).toMatch(/^3\./);
  expect(Object.keys(schema.paths).length).toBeGreaterThan(0);
});

test('unknown API routes return a 404', async ({ request }) => {
  const response = await request.get('/api/no-such-resource-for-smoke-test');
  expect(response.status()).toBe(404);
});
