const blogsRouter = require("express").Router()
const Blog = require("../models/blog")
const { userExtractor } = require("../utils/middleware")

blogsRouter.get("/", async (request, response) => {
  const blogs = await Blog.find({}).populate("user", {
    username: 1,
    name: 1,
  })
  response.json(blogs)
})

blogsRouter.post("/", userExtractor, async (request, response) => {
  const { title, author, url, likes } = request.body
  const user = request.user

  const blog = new Blog({
    title,
    author,
    url,
    likes,
    user: user._id,
  })

  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()

  await savedBlog.populate("user", { username: 1, name: 1 })
  response.status(201).json(savedBlog)
})

blogsRouter.delete("/:id", userExtractor, async (request, response) => {
  const blog = await Blog.findById(request.params.id)
  if (!blog) {
    return response.status(404).end()
  }

  if (!blog.user || blog.user.toString() !== request.user._id.toString()) {
    return response
      .status(403)
      .json({ error: "only the creator can delete a blog" })
  }

  await blog.deleteOne()
  request.user.blogs = request.user.blogs.filter(
    id => id.toString() !== blog._id.toString(),
  )
  await request.user.save()
  response.status(204).end()
})

blogsRouter.put("/:id", async (request, response) => {
  const blog = await Blog.findById(request.params.id)
  if (!blog) {
    return response.status(404).end()
  }

  for (const field of ["title", "author", "url", "likes"]) {
    if (request.body[field] !== undefined)
      blog[field] = request.body[field]
  }

  const updatedBlog = await blog.save()
  await updatedBlog.populate("user", { username: 1, name: 1 })
  response.json(updatedBlog)
})

blogsRouter.post("/:id/comments", async (request, response) => {
  const { comment } = request.body
  if (!comment) {
    return response.status(400).json({ error: "comment missing" })
  }

  const blog = await Blog.findById(request.params.id)
  if (!blog) {
    return response.status(404).end()
  }

  blog.comments = blog.comments.concat(comment)

  const updatedBlog = await blog.save()
  await updatedBlog.populate("user", { username: 1, name: 1 })
  response.status(201).json(updatedBlog)
})

module.exports = blogsRouter
