import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {
    setBlogs(state, action) {
      return action.payload
    },
    appendBlog(state, action) {
      state.push(action.payload)
    },
    updateBlog(state, action) {
      const updated = action.payload
      return state.map((blog) => (blog.id === updated.id ? updated : blog))
    },
    removeBlog(state, action) {
      const id = action.payload
      return state.filter((blog) => blog.id !== id)
    },
  },
})

export const { setBlogs, appendBlog, updateBlog, removeBlog } = blogSlice.actions

export const initializeBlogs = () => async (dispatch) => {
  const blogs = await blogService.getAll()
  dispatch(setBlogs(blogs))
}

export const createBlog = (blogObject) => async (dispatch) => {
  const created = await blogService.create(blogObject)
  dispatch(appendBlog(created))
  return created
}

export const likeBlog = (blog) => async (dispatch) => {
  const updated = await blogService.update(blog.id, {
    user: blog.user?.id || blog.user,
    likes: blog.likes + 1,
    author: blog.author,
    title: blog.title,
    url: blog.url,
  })
  dispatch(updateBlog(updated))
  return updated
}

export const deleteBlog = (id) => async (dispatch) => {
  await blogService.remove(id)
  dispatch(removeBlog(id))
}

export const commentOnBlog = (id, comment) => async (dispatch) => {
  const updated = await blogService.addComment(id, comment)
  dispatch(updateBlog(updated))
  return updated
}

export default blogSlice.reducer
