const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
  it('should return 400 if prompt is missing', async () => {
    const res = await request(app)
      .post('/api/generate-copy')
      .send({ template: 'pas', tone: 'Witty' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Prompt, template, and tone are required');
  });

  it('should return 400 if template is invalid', async () => {
    const res = await request(app)
      .post('/api/generate-copy')
      .send({ prompt: 'test', template: 'invalid_template', tone: 'Professional' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Invalid template selected');
  });

  it('should serve static files', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
  });
});
