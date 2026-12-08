import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {
  commentOnBlog,
  deleteBlog,
  likeBlog,
} from '../reducers/blogReducer'
import { notify } from '../reducers/notificationReducer'
import { initializeUsers } from '../reducers/usersReducer'

const BlogView = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [comment, setComment] = useState('')

  const blog = useSelector((state) => state.blogs.find((b) => b.id === id))
  const currentUser = useSelector((state) => state.user)

  if (!blog) {
    return <p>Blog not found.</p>
  }

  const isOwner =
    currentUser && blog.user && blog.user.username === currentUser.username

  const handleLike = async () => {
    try {
      await dispatch(likeBlog(blog))
    } catch {
      dispatch(notify('failed to update likes', 'error'))
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) return
    try {
      await dispatch(deleteBlog(blog.id))
      dispatch(initializeUsers())
      dispatch(notify(`Removed ${blog.title}`))
      navigate('/')
    } catch {
      dispatch(notify('failed to remove blog', 'error'))
    }
  }

  const handleComment = async (event) => {
    event.preventDefault()
    if (!comment.trim()) return
    try {
      await dispatch(commentOnBlog(blog.id, comment.trim()))
      setComment('')
    } catch {
      dispatch(notify('failed to add comment', 'error'))
    }
  }

  return (
    <div className="card">
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </div>
      <div style={{ margin: '0.5rem 0' }}>
        {blog.likes} likes <button onClick={handleLike}>like</button>
      </div>
      {blog.user && <div>added by {blog.user.name}</div>}
      {isOwner && (
        <div style={{ marginTop: '0.5rem' }}>
          <button className="danger" onClick={handleDelete}>
            remove
          </button>
        </div>
      )}

      <h3>comments</h3>
      <form onSubmit={handleComment}>
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="write a comment"
        />
        <button type="submit">add comment</button>
      </form>
      <ul>
        {(blog.comments || []).map((c, index) => (
          <li key={`${blog.id}-comment-${index}`}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

export default BlogView
