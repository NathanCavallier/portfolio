import request from 'supertest';
import app from '../app.js';

describe('POST /api/sentiment', () => {
  test('retourne une émotion happy', async () => {
    const res = await request(app).post('/api/sentiment').send({ text: "C'est super génial merci !" });
    expect(res.status).toBe(200);
    expect(res.body.emotion).toBe('happy');
  });

  test('retourne 400 si texte vide', async () => {
    const res = await request(app).post('/api/sentiment').send({ text: '' });
    expect(res.status).toBe(400);
  });
});
