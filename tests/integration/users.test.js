const request = require('supertest');
const app = require('../../src/app');
describe('Users integration', () => {
  test('400 sur id invalide', async () => {
    const res = await request(app).get('/users/abc');
    expect(res.status).toBe(400);
  });
  test('200 sur id valide', async () => {
    const res = await request(app).get('/users/1');
    expect(res.status).toBe(200);
  });
});
