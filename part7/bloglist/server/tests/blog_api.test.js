const assert = require("node:assert")
const { test, after, beforeEach, describe } = require("node:test")
const bcrypt = require("bcrypt")
const mongoose = require("mongoose")
const supertest = require("supertest")
const app = require("../app")
const helper = require("./test_helper")
const Blog = require("../models/blog")
const User = require("../models/user")

const api = supertest(app)

let token = null

const loginAs = async (username, password) => {
  const response = await api
    .post("/api/login")
    .send({ username, password })
  return response.body.token
}

describe("when there are initially some blogs saved", () => {
  beforeEach(async () => {
    await Blog.deleteMany({})
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash("sekret", 10)
    const user = new User({
      username: "root",
      name: "Superuser",
      passwordHash,
    })
    await user.save()

    const blogs = await Blog.insertMany(
      helper.initialBlogs.map(blog => ({ ...blog, user: user._id })),
    )
    user.blogs = blogs.map(blog => blog._id)
    await user.save()

    token = await loginAs("root", "sekret")
  })

  test("blogs are returned as json", async () => {
    await api
      .get("/api/blogs")
      .expect(200)
      .expect("Content-Type", /application\/json/)
  })

  test("all blogs are returned", async () => {
    const response = await api.get("/api/blogs")

    assert.strictEqual(response.body.length, helper.initialBlogs.length)
  })

  test("unique identifier property of the blogs is named id", async () => {
    const response = await api.get("/api/blogs")

    response.body.forEach(blog => {
      assert.ok(blog.id)
      assert.strictEqual(blog._id, undefined)
    })
  })

  test("blogs contain information on the creator", async () => {
    const response = await api.get("/api/blogs")

    assert.strictEqual(response.body[0].user.username, "root")
  })

  describe("addition of a new blog", () => {
    test("succeeds with valid data and a valid token", async () => {
      const newBlog = {
        title: "First class tests",
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.htmll",
        likes: 10,
      }

      await api
        .post("/api/blogs")
        .set("Authorization", `Bearer ${token}`)
        .send(newBlog)
        .expect(201)
        .expect("Content-Type", /application\/json/)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

      const titles = blogsAtEnd.map(b => b.title)
      assert(titles.includes("First class tests"))
    })

    test("likes defaults to 0 if missing", async () => {
      const newBlog = {
        title: "Type wars",
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
      }

      const response = await api
        .post("/api/blogs")
        .set("Authorization", `Bearer ${token}`)
        .send(newBlog)
        .expect(201)

      assert.strictEqual(response.body.likes, 0)
    })

    test("fails with status code 400 if title is missing", async () => {
      const newBlog = {
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
      }

      await api
        .post("/api/blogs")
        .set("Authorization", `Bearer ${token}`)
        .send(newBlog)
        .expect(400)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })

    test("fails with status code 400 if url is missing", async () => {
      const newBlog = {
        title: "Type wars",
        author: "Robert C. Martin",
      }

      await api
        .post("/api/blogs")
        .set("Authorization", `Bearer ${token}`)
        .send(newBlog)
        .expect(400)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })

    test("fails with status code 401 if token is not provided", async () => {
      const newBlog = {
        title: "Type wars",
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
      }

      await api.post("/api/blogs").send(newBlog).expect(401)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })
  })

  describe("deletion of a blog", () => {
    test("succeeds with status code 204 if done by the creator", async () => {
      const blogsAtStart = await helper.blogsInDb()
      const blogToDelete = blogsAtStart[0]

      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .set("Authorization", `Bearer ${token}`)
        .expect(204)

      const blogsAtEnd = await helper.blogsInDb()

      const ids = blogsAtEnd.map(b => b.id)
      assert(!ids.includes(blogToDelete.id))

      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)

      const [creator] = await helper.usersInDb()
      assert.strictEqual(
        creator.blogs.length,
        helper.initialBlogs.length - 1,
      )
    })

    test("fails with status code 401 if token is not provided", async () => {
      const blogsAtStart = await helper.blogsInDb()
      const blogToDelete = blogsAtStart[0]

      await api.delete(`/api/blogs/${blogToDelete.id}`).expect(401)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })

    test("fails with status code 403 if done by another user", async () => {
      const passwordHash = await bcrypt.hash("salainen", 10)
      await new User({ username: "mluukkai", passwordHash }).save()
      const otherToken = await loginAs("mluukkai", "salainen")

      const blogsAtStart = await helper.blogsInDb()
      const blogToDelete = blogsAtStart[0]

      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .set("Authorization", `Bearer ${otherToken}`)
        .expect(403)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })

    test("fails with status code 404 if blog does not exist", async () => {
      const validNonexistingId = await helper.nonExistingId()

      await api
        .delete(`/api/blogs/${validNonexistingId}`)
        .set("Authorization", `Bearer ${token}`)
        .expect(404)
    })
  })

  describe("updating a blog", () => {
    test("succeeds in updating the likes", async () => {
      const blogsAtStart = await helper.blogsInDb()
      const blogToUpdate = blogsAtStart[0]

      const response = await api
        .put(`/api/blogs/${blogToUpdate.id}`)
        .send({ ...blogToUpdate, likes: blogToUpdate.likes + 1 })
        .expect(200)
        .expect("Content-Type", /application\/json/)

      assert.strictEqual(response.body.likes, blogToUpdate.likes + 1)

      const blogsAtEnd = await helper.blogsInDb()
      const updatedBlog = blogsAtEnd.find(b => b.id === blogToUpdate.id)
      assert.strictEqual(updatedBlog.likes, blogToUpdate.likes + 1)
    })

    test("fails with status code 404 if blog does not exist", async () => {
      const validNonexistingId = await helper.nonExistingId()

      await api
        .put(`/api/blogs/${validNonexistingId}`)
        .send(helper.initialBlogs[0])
        .expect(404)
    })

    test("fails with status code 400 if id is invalid", async () => {
      await api
        .put("/api/blogs/5a3d5da59070081a82a3445")
        .send(helper.initialBlogs[0])
        .expect(400)
    })
  })

  describe("commenting a blog", () => {
    test("succeeds without a token and stores the comment", async () => {
      const blogsAtStart = await helper.blogsInDb()
      const blogToComment = blogsAtStart[0]

      const response = await api
        .post(`/api/blogs/${blogToComment.id}/comments`)
        .send({ comment: "a must read" })
        .expect(201)
        .expect("Content-Type", /application\/json/)

      assert.deepStrictEqual(response.body.comments, ["a must read"])

      const blogsAtEnd = await helper.blogsInDb()
      const commentedBlog = blogsAtEnd.find(b => b.id === blogToComment.id)
      assert.deepStrictEqual(commentedBlog.comments, ["a must read"])
    })

    test("fails with status code 400 if comment is missing", async () => {
      const blogsAtStart = await helper.blogsInDb()

      await api
        .post(`/api/blogs/${blogsAtStart[0].id}/comments`)
        .send({})
        .expect(400)
    })
  })
})

after(async () => {
  await mongoose.connection.close()
})
