const request = require('supertest');
const createApp = require('../../src/app');

const VALID_ADOPTION = {
  petName: 'Firulais',
  ownerName: 'Juan Perez',
  date: '2024-01-15T10:00:00.000Z',
  status: 'pending',
};

describe('Adoption API - Functional Tests', () => {
  let app;

  beforeEach(() => {
    app = createApp();
  });

  describe('POST /api/adoptions', () => {
    it('should create an adoption successfully with valid data', async () => {
      const res = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect('Content-Type', /json/)
        .expect(201);

      expect(res.body).toHaveProperty('id');
      expect(res.body.petName).toBe('Firulais');
      expect(res.body.ownerName).toBe('Juan Perez');
      expect(res.body.status).toBe('pending');
    });

    it('should create adoption with default status when not provided', async () => {
      const { status, ...data } = VALID_ADOPTION;
      const res = await request(app)
        .post('/api/adoptions')
        .send(data)
        .expect(201);

      expect(res.body.status).toBe('pending');
    });

    it('should create adoption with default date when not provided', async () => {
      const { date, ...data } = VALID_ADOPTION;
      const res = await request(app)
        .post('/api/adoptions')
        .send(data)
        .expect(201);

      expect(res.body).toHaveProperty('date');
    });

    it('should return 400 when petName is missing', async () => {
      const { petName, ...data } = VALID_ADOPTION;
      const res = await request(app)
        .post('/api/adoptions')
        .send(data)
        .expect(400);

      expect(res.body.error).toMatch(/petName/);
    });

    it('should return 400 when petName is empty string', async () => {
      const res = await request(app)
        .post('/api/adoptions')
        .send({ ...VALID_ADOPTION, petName: '   ' })
        .expect(400);

      expect(res.body.error).toMatch(/petName/);
    });

    it('should return 400 when petName is not a string', async () => {
      const res = await request(app)
        .post('/api/adoptions')
        .send({ ...VALID_ADOPTION, petName: 123 })
        .expect(400);

      expect(res.body.error).toMatch(/petName/);
    });

    it('should return 400 when ownerName is missing', async () => {
      const { ownerName, ...data } = VALID_ADOPTION;
      const res = await request(app)
        .post('/api/adoptions')
        .send(data)
        .expect(400);

      expect(res.body.error).toMatch(/ownerName/);
    });

    it('should return 400 when ownerName is empty string', async () => {
      const res = await request(app)
        .post('/api/adoptions')
        .send({ ...VALID_ADOPTION, ownerName: '   ' })
        .expect(400);

      expect(res.body.error).toMatch(/ownerName/);
    });

    it('should return 400 when ownerName is not a string', async () => {
      const res = await request(app)
        .post('/api/adoptions')
        .send({ ...VALID_ADOPTION, ownerName: 456 })
        .expect(400);

      expect(res.body.error).toMatch(/ownerName/);
    });

    it('should return 400 when date is invalid', async () => {
      const res = await request(app)
        .post('/api/adoptions')
        .send({ ...VALID_ADOPTION, date: 'not-a-date' })
        .expect(400);

      expect(res.body.error).toMatch(/date/);
    });

    it('should return 400 when status is invalid', async () => {
      const res = await request(app)
        .post('/api/adoptions')
        .send({ ...VALID_ADOPTION, status: 'unknown' })
        .expect(400);

      expect(res.body.error).toMatch(/status/);
    });

    it('should accept valid status values (pending, completed, cancelled)', async () => {
      for (const status of ['pending', 'completed', 'cancelled']) {
        const res = await request(app)
          .post('/api/adoptions')
          .send({ ...VALID_ADOPTION, status })
          .expect(201);

        expect(res.body.status).toBe(status);
      }
    });
  });

  describe('GET /api/adoptions', () => {
    it('should return empty array when no adoptions exist', async () => {
      const res = await request(app)
        .get('/api/adoptions')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(res.body).toEqual([]);
    });

    it('should return all created adoptions', async () => {
      await request(app).post('/api/adoptions').send(VALID_ADOPTION);
      await request(app).post('/api/adoptions').send({
        ...VALID_ADOPTION,
        petName: 'Rex',
        ownerName: 'Maria',
      });

      const res = await request(app)
        .get('/api/adoptions')
        .expect(200);

      expect(res.body).toHaveLength(2);
    });
  });

  describe('GET /api/adoptions/:id', () => {
    it('should return an adoption by ID', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .get(`/api/adoptions/${created.body.id}`)
        .expect(200);

      expect(res.body.id).toBe(created.body.id);
      expect(res.body.petName).toBe('Firulais');
    });

    it('should return 404 for non-existent ID', async () => {
      const res = await request(app)
        .get('/api/adoptions/9999')
        .expect(404);

      expect(res.body.error).toMatch(/not found/i);
    });
  });

  describe('PUT /api/adoptions/:id', () => {
    it('should update an adoption successfully', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .put(`/api/adoptions/${created.body.id}`)
        .send({ petName: 'Firulais Updated', status: 'completed' })
        .expect(200);

      expect(res.body.petName).toBe('Firulais Updated');
      expect(res.body.status).toBe('completed');
      expect(res.body.id).toBe(created.body.id);
    });

    it('should return 404 when updating non-existent adoption', async () => {
      const res = await request(app)
        .put('/api/adoptions/9999')
        .send({ petName: 'Ghost' })
        .expect(404);

      expect(res.body.error).toMatch(/not found/i);
    });

    it('should return 400 when updating with invalid petName', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .put(`/api/adoptions/${created.body.id}`)
        .send({ petName: '   ' })
        .expect(400);

      expect(res.body.error).toMatch(/petName/);
    });

    it('should return 400 when updating with invalid ownerName', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .put(`/api/adoptions/${created.body.id}`)
        .send({ ownerName: 123 })
        .expect(400);

      expect(res.body.error).toMatch(/ownerName/);
    });

    it('should return 400 when updating with invalid date', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .put(`/api/adoptions/${created.body.id}`)
        .send({ date: 'invalid-date' })
        .expect(400);

      expect(res.body.error).toMatch(/date/);
    });

    it('should return 400 when updating with invalid status', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .put(`/api/adoptions/${created.body.id}`)
        .send({ status: 'unknown' })
        .expect(400);

      expect(res.body.error).toMatch(/status/);
    });

    it('should allow partial update (only one field)', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .put(`/api/adoptions/${created.body.id}`)
        .send({ status: 'cancelled' })
        .expect(200);

      expect(res.body.status).toBe('cancelled');
      expect(res.body.petName).toBe('Firulais');
    });
  });

  describe('DELETE /api/adoptions/:id', () => {
    it('should delete an adoption successfully', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const res = await request(app)
        .delete(`/api/adoptions/${created.body.id}`)
        .expect(200);

      expect(res.body.message).toMatch(/deleted/i);
      expect(res.body.id).toBe(created.body.id);
    });

    it('should return 404 when deleting non-existent adoption', async () => {
      const res = await request(app)
        .delete('/api/adoptions/9999')
        .expect(404);

      expect(res.body.error).toMatch(/not found/i);
    });

    it('should not retrieve a deleted adoption', async () => {
      const created = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      await request(app)
        .delete(`/api/adoptions/${created.body.id}`)
        .expect(200);

      await request(app)
        .get(`/api/adoptions/${created.body.id}`)
        .expect(404);
    });
  });

  describe('Integration flow', () => {
    it('should handle a full CRUD lifecycle', async () => {
      const createRes = await request(app)
        .post('/api/adoptions')
        .send(VALID_ADOPTION)
        .expect(201);

      const id = createRes.body.id;

      const getRes = await request(app)
        .get(`/api/adoptions/${id}`)
        .expect(200);
      expect(getRes.body.petName).toBe('Firulais');

      await request(app)
        .put(`/api/adoptions/${id}`)
        .send({ status: 'completed' })
        .expect(200);

      const updatedRes = await request(app)
        .get(`/api/adoptions/${id}`)
        .expect(200);
      expect(updatedRes.body.status).toBe('completed');

      await request(app)
        .delete(`/api/adoptions/${id}`)
        .expect(200);

      await request(app)
        .get(`/api/adoptions/${id}`)
        .expect(404);
    });
  });
});