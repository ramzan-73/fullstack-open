import { useState } from 'react'

const Blog = ({ blog, handleLike, handleDelete, currentUser }) => {
  const [detailsVisible, setDetailsVisible] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
  }

  const isOwner =
    currentUser &&
    blog.user &&
    blog.user.username === currentUser.username

  return (
    <div style={blogStyle} className="blog" data-testid="blog-item">
      <div className="blog-summary">
        {blog.title} {blog.author}{' '}
        <button onClick={() => setDetailsVisible(!detailsVisible)}>
          {detailsVisible ? 'hide' : 'view'}
        </button>
      </div>

      {detailsVisible && (
        <div className="blog-details">
          <div>{blog.url}</div>
          <div>
            likes <span data-testid="likes-count">{blog.likes}</span>{' '}
            <button onClick={() => handleLike(blog)}>like</button>
          </div>
          {blog.user && <div>{blog.user.name}</div>}
          {isOwner && (
            <button onClick={() => handleDelete(blog)}>remove</button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog
