import { after, before, beforeEach, describe, test } from 'node:test'
import assert from 'node:assert/strict'
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import supertest from 'supertest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import app from '../app.js'
import User from '../models/user.js'
import config from '../utils/config.js'
import helper from './test_helper.js'

const api = supertest(app)

let mongoServer

before(async () => {
  if (config.MONGODB_URI) {
    await mongoose.connect(config.MONGODB_URI)
  } else {
    mongoServer = await MongoMemoryServer.create()
    await mongoose.connect(mongoServer.getUri())
  }
})

beforeEach(async () => {
  await User.deleteMany({})
  const passwordHash = await bcrypt.hash('sekret', 10)
  const user = new User({ username: 'root', name: 'Root', passwordHash })
  await user.save()
})

after(async () => {
  await mongoose.connection.close()
  if (mongoServer) {
    await mongoServer.stop()
  }
})

describe('when there is initially one user in db', () => {
  test('creation succeeds with a fresh username', async () => {
    const usersAtStart = await helper.usersInDb()

    await api
      .post('/api/users')
      .send({
        username: 'mluukkai',
        name: 'Matti Luukkainen',
        password: 'salainen',
      })
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

    const usernames = usersAtEnd.map((u) => u.username)
    assert.ok(usernames.includes('mluukkai'))
  })

  test('creation fails with proper statuscode and message if username already taken', async () => {
    const usersAtStart = await helper.usersInDb()

    const result = await api
      .post('/api/users')
      .send({
        username: 'root',
        name: 'Superuser',
        password: 'sekret',
      })
      .expect(400)
      .expect('Content-Type', /application\/json/)

    assert.match(result.body.error, /expected `username` to be unique/)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test('creation fails if username or password is shorter than 3 characters', async () => {
    await api
      .post('/api/users')
      .send({ username: 'ab', name: 'Short', password: 'validpassword' })
      .expect(400)

    const passRes = await api
      .post('/api/users')
      .send({ username: 'validuser', name: 'Short Pass', password: '12' })
      .expect(400)

    assert.match(passRes.body.error, /password must be at least 3/)
  })
})
