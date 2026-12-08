const dummy = () => 1

const totalLikes = (blogs) =>
  blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0)

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null

  const top = blogs.reduce((best, current) =>
    current.likes > best.likes ? current : best
  )

  return {
    title: top.title,
    author: top.author,
    likes: top.likes,
  }
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null

  const counts = blogs.reduce((acc, blog) => {
    acc[blog.author] = (acc[blog.author] || 0) + 1
    return acc
  }, {})

  const [author, count] = Object.entries(counts).reduce((best, entry) =>
    entry[1] > best[1] ? entry : best
  )

  return { author, blogs: count }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null

  const counts = blogs.reduce((acc, blog) => {
    acc[blog.author] = (acc[blog.author] || 0) + (blog.likes || 0)
    return acc
  }, {})

  const [author, likes] = Object.entries(counts).reduce((best, entry) =>
    entry[1] > best[1] ? entry : best
  )

  return { author, likes }
}

export default {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
}
