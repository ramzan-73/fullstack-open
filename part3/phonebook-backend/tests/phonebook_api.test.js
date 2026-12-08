import { after, before, beforeEach, describe, test } from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import supertest from 'supertest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import app from '../app.js'
import Person from '../models/person.js'

const api = supertest(app)

const initialPersons = [
  { name: 'Arto Hellas', number: '040-123456' },
  { name: 'Ada Lovelace', number: '09-445323523' },
]

let mongoServer

before(async () => {
  mongoServer = await MongoMemoryServer.create()
  await mongoose.connect(mongoServer.getUri())
})

beforeEach(async () => {
  await Person.deleteMany({})
  await Person.insertMany(initialPersons)
})

after(async () => {
  await mongoose.connection.close()
  await mongoServer.stop()
})

describe('Phonebook API', () => {
  test('GET /api/persons returns json list', async () => {
    const res = await api
      .get('/api/persons')
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.equal(res.body.length, initialPersons.length)
  })

  test('GET /info returns entry count', async () => {
    const res = await api.get('/info').expect(200)
    assert.match(res.text, /Phonebook has info for 2 people/)
  })

  test('POST /api/persons creates a valid person', async () => {
    const res = await api
      .post('/api/persons')
      .send({ name: 'Grace Hopper', number: '09-1234567' })
      .expect(201)
      .expect('Content-Type', /application\/json/)

    assert.equal(res.body.name, 'Grace Hopper')
    const all = await Person.find({})
    assert.equal(all.length, 3)
  })

  test('POST /api/persons rejects invalid phone number', async () => {
    const res = await api
      .post('/api/persons')
      .send({ name: 'Grace Hopper', number: '12345' })
      .expect(400)

    assert.ok(res.body.error)
  })

  test('POST /api/persons rejects short name and duplicate name', async () => {
    await api
      .post('/api/persons')
      .send({ name: 'Al', number: '040-123456' })
      .expect(400)

    const dup = await api
      .post('/api/persons')
      .send({ name: 'Arto Hellas', number: '040-999999' })
      .expect(400)

    assert.match(dup.body.error, /unique/i)
  })

  test('PUT /api/persons/:id updates an existing entry', async () => {
    const [first] = await Person.find({})
    const res = await api
      .put(`/api/persons/${first.id}`)
      .send({ name: first.name, number: '040-7654321' })
      .expect(200)

    assert.equal(res.body.number, '040-7654321')
  })

  test('DELETE /api/persons/:id removes an entry', async () => {
    const [first] = await Person.find({})
    await api.delete(`/api/persons/${first.id}`).expect(204)
    const remaining = await Person.find({})
    assert.equal(remaining.length, 1)
  })
})
