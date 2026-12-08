import { after, before, beforeEach, describe, test } from 'node:test'
import assert from 'node:assert/strict'
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import supertest from 'supertest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import app from '../app.js'
import Blog from '../models/blog.js'
import User from '../models/user.js'
import config from '../utils/config.js'
import helper from './test_helper.js'

const api = supertest(app)

let mongoServer
let authToken
let primaryUser

before(async () => {
  if (config.MONGODB_URI) {
    await mongoose.connect(config.MONGODB_URI)
  } else {
    mongoServer = await MongoMemoryServer.create()
    await mongoose.connect(mongoServer.getUri())
  }
})

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('sekret', 10)
  primaryUser = await new User({
    username: 'root',
    name: 'Superuser',
    passwordHash,
  }).save()

  const blogObjects = helper.initialBlogs.map(
    (blog) => new Blog({ ...blog, user: primaryUser._id })
  )
  const savedBlogs = await Blog.insertMany(blogObjects)
  primaryUser.blogs = savedBlogs.map((b) => b._id)
  await primaryUser.save()

  const loginRes = await api
    .post('/api/login')
    .send({ username: 'root', password: 'sekret' })
  authToken = loginRes.body.token
})

after(async () => {
  await mongoose.connection.close()
  if (mongoServer) {
    await mongoServer.stop()
  }
})

describe('when there is initially some blogs saved', () => {
  test('blogs are returned as json', async () => {
    const response = await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.length, helper.initialBlogs.length)
  })

  test('unique identifier property of blog posts is named id', async () => {
    const response = await api.get('/api/blogs')
    assert.ok(response.body[0].id)
    assert.strictEqual(response.body[0]._id, undefined)
  })
})

describe('addition of a new blog', () => {
  test('succeeds with valid data and token', async () => {
    const newBlog = {
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
      likes: 12,
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${authToken}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

    const titles = blogsAtEnd.map((b) => b.title)
    assert.ok(titles.includes('Canonical string reduction'))
  })

  test('defaults likes property to 0 if missing', async () => {
    const newBlog = {
      title: 'First class tests',
      author: 'Robert C. Martin',
      url: 'http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.html',
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${authToken}`)
      .send(newBlog)
      .expect(201)

    assert.strictEqual(response.body.likes, 0)
  })

  test('fails with status 400 if title or url is missing', async () => {
    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ author: 'No Title', url: 'https://example.com' })
      .expect(400)

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ title: 'No Url', author: 'Author' })
      .expect(400)
  })

  test('fails with status 401 if token is not provided', async () => {
    await api
      .post('/api/blogs')
      .send({
        title: 'Unauthorized blog',
        author: 'Nobody',
        url: 'https://example.com',
      })
      .expect(401)
  })
})

describe('deletion and updating of a blog', () => {
  test('succeeds with status 204 if deleted by creator', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToDelete = blogsAtStart[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', `Bearer ${authToken}`)
      .expect(204)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)
  })

  test('fails with status 401 if deleted by another user', async () => {
    await api.post('/api/users').send({
      username: 'otheruser',
      name: 'Other User',
      password: 'password123',
    })
    const otherLogin = await api
      .post('/api/login')
      .send({ username: 'otheruser', password: 'password123' })

    const [blogToDelete] = await helper.blogsInDb()
    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', `Bearer ${otherLogin.body.token}`)
      .expect(401)
  })

  test('updates likes of an existing blog', async () => {
    const [blogToUpdate] = await helper.blogsInDb()

    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ ...blogToUpdate, likes: blogToUpdate.likes + 10 })
      .expect(200)

    assert.strictEqual(response.body.likes, blogToUpdate.likes + 10)
  })

  test('adds an anonymous comment to a blog', async () => {
    const [blogToComment] = await helper.blogsInDb()

    const response = await api
      .post(`/api/blogs/${blogToComment.id}/comments`)
      .send({ comment: 'Great post!' })
      .expect(201)

    assert.ok(response.body.comments.includes('Great post!'))
  })
})
