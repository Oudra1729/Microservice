const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const User = require('../models/user.model');

beforeAll(async () => {
  await mongoose.connect('mongodb://127.0.0.1:27017/user_service_test');
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

afterEach(async () => {
  await User.deleteMany();
});

describe('User Auth', () => {

  it('should register a new user', async () => {
    const uniqueEmail = `test${Date.now()}@example.com`;

    const res = await request(app).post('/api/users/register').send({
      name: 'Brahim',
      email: uniqueEmail,
      password: '123456'
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
  });

  it('should login an existing user', async () => {
    const email = `brahim${Date.now()}@example.com`;

    await request(app).post('/api/users/register').send({
      name: 'Brahim',
      email,
      password: '123456'
    });

    const res = await request(app).post('/api/users/login').send({
      email,
      password: '123456'
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should not login with wrong password', async () => {
    const email = `wrongpass${Date.now()}@example.com`;

    await request(app).post('/api/users/register').send({
      name: 'Brahim',
      email,
      password: '123456'
    });

    const res = await request(app).post('/api/users/login').send({
      email,
      password: 'wrongpassword'
    });

    expect(res.statusCode).toBe(401);
  });

  it('should not register with existing email', async () => {
    const email = `existing${Date.now()}@example.com`;

    await request(app).post('/api/users/register').send({
      name: 'Brahim',
      email,
      password: '123456'
    });

    const res = await request(app).post('/api/users/register').send({
      name: 'Other',
      email,
      password: 'another'
    });

    expect(res.statusCode).toBe(400);
  });
});
