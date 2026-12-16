// eslint-disable-next-line no-unused-vars
const dummy = blogs => {
  return 1
}

const totalLikes = blogs => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = blogs => {
  if (blogs.length === 0) {
    return null
  }

  return blogs.reduce((favorite, blog) =>
    blog.likes > favorite.likes ? blog : favorite,
  )
}

const topAuthor = (blogs, valueOf, field) => {
  if (blogs.length === 0) {
    return null
  }

  const counts = {}
  blogs.forEach(blog => {
    counts[blog.author] = (counts[blog.author] || 0) + valueOf(blog)
  })

  const author = Object.keys(counts).reduce((top, author) =>
    counts[author] > counts[top] ? author : top,
  )

  return { author, [field]: counts[author] }
}

const mostBlogs = blogs => {
  return topAuthor(blogs, () => 1, "blogs")
}

const mostLikes = blogs => {
  return topAuthor(blogs, blog => blog.likes, "likes")
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
}
