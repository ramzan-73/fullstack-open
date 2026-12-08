import cors from 'cors'
import express from 'express'
import blogsRouter from './controllers/blogs.js'
import loginRouter from './controllers/login.js'
import testingRouter from './controllers/testing.js'
import usersRouter from './controllers/users.js'
import middleware from './utils/middleware.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use(middleware.requestLogger)
app.use(middleware.tokenExtractor)

app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)

if (process.env.NODE_ENV === 'test') {
  app.use('/api/testing', testingRouter)
}

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

export default app
