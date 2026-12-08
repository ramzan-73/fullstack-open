import { useRef } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import BlogForm from './BlogForm'
import Togglable from './Togglable'

const BlogList = () => {
  const blogFormRef = useRef()
  const blogs = useSelector((state) =>
    [...state.blogs].sort((a, b) => b.likes - a.likes)
  )

  return (
    <div>
      <Togglable buttonLabel="create new blog" ref={blogFormRef}>
        <BlogForm onCreated={() => blogFormRef.current?.toggleVisibility()} />
      </Togglable>

      {blogs.map((blog) => (
        <div key={blog.id} className="card">
          <Link to={`/blogs/${blog.id}`}>
            {blog.title} — {blog.author}
          </Link>
        </div>
      ))}
    </div>
  )
}

export default BlogList
