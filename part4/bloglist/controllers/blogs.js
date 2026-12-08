import express from 'express'
import Blog from '../models/blog.js'
import middleware from '../utils/middleware.js'

const blogsRouter = express.Router()

blogsRouter.get('/', async (request, response, next) => {
  try {
    const blogs = await Blog.find({}).populate('user', {
      username: 1,
      name: 1,
    })
    response.json(blogs)
  } catch (error) {
    next(error)
  }
})

blogsRouter.post(
  '/',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const { title, author, url, likes } = request.body
      const user = request.user

      const blog = new Blog({
        title,
        author,
        url,
        likes: likes ?? 0,
        user: user._id,
      })

      const savedBlog = await blog.save()
      user.blogs = user.blogs.concat(savedBlog._id)
      await user.save()

      const populatedBlog = await savedBlog.populate('user', {
        username: 1,
        name: 1,
      })
      response.status(201).json(populatedBlog)
    } catch (error) {
      next(error)
    }
  }
)

blogsRouter.delete(
  '/:id',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const blog = await Blog.findById(request.params.id)
      if (!blog) {
        return response.status(404).end()
      }

      if (blog.user.toString() !== request.user._id.toString()) {
        return response
          .status(401)
          .json({ error: 'only the creator can delete a blog' })
      }

      await Blog.findByIdAndDelete(request.params.id)
      request.user.blogs = request.user.blogs.filter(
        (id) => id.toString() !== request.params.id
      )
      await request.user.save()

      response.status(204).end()
    } catch (error) {
      next(error)
    }
  }
)

blogsRouter.put('/:id', async (request, response, next) => {
  try {
    const { title, author, url, likes } = request.body

    const updatedBlog = await Blog.findByIdAndUpdate(
      request.params.id,
      { title, author, url, likes },
      { new: true, runValidators: true, context: 'query' }
    ).populate('user', { username: 1, name: 1 })

    if (!updatedBlog) {
      return response.status(404).end()
    }

    response.json(updatedBlog)
  } catch (error) {
    next(error)
  }
})

blogsRouter.post('/:id/comments', async (request, response, next) => {
  try {
    const { comment } = request.body
    if (!comment || !comment.trim()) {
      return response.status(400).json({ error: 'comment is required' })
    }

    const blog = await Blog.findById(request.params.id)
    if (!blog) {
      return response.status(404).end()
    }

    blog.comments = blog.comments.concat(comment.trim())
    const savedBlog = await blog.save()
    const populatedBlog = await savedBlog.populate('user', {
      username: 1,
      name: 1,
    })
    response.status(201).json(populatedBlog)
  } catch (error) {
    next(error)
  }
})

export default blogsRouter
