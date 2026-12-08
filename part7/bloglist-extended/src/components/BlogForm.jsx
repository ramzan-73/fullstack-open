import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createBlog } from '../reducers/blogReducer'
import { notify } from '../reducers/notificationReducer'
import { initializeUsers } from '../reducers/usersReducer'

const BlogForm = ({ onCreated }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const created = await dispatch(createBlog({ title, author, url }))
      dispatch(initializeUsers())
      setTitle('')
      setAuthor('')
      setUrl('')
      onCreated?.()
      dispatch(
        notify(`a new blog ${created.title} by ${created.author} added`)
      )
    } catch (error) {
      dispatch(
        notify(error.response?.data?.error || 'failed to create blog', 'error')
      )
    }
  }

  return (
    <div>
      <h3>Create new</h3>
      <form onSubmit={handleSubmit}>
        <div>
          title:{' '}
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="title"
          />
        </div>
        <div>
          author:{' '}
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="author"
          />
        </div>
        <div>
          url:{' '}
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="url"
          />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default BlogForm
