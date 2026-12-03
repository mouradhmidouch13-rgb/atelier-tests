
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

  test('retourne un identifiant numérique', async () => {
    const res = await request(app).get('/users/42');
    expect(res.body).toEqual({ id: 42 });
  });

  test('retourne une réponse JSON', async () => {
    const res = await request(app).get('/users/1');
    expect(res.headers['content-type']).toMatch(/application\/json/);
  });

  test('ne divulgue pas la technologie du serveur', async () => {
    const res = await request(app).get('/users/1');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

});
