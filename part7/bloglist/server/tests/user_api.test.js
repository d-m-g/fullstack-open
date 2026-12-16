const assert = require("node:assert")
const { test, after, beforeEach, describe } = require("node:test")
const bcrypt = require("bcrypt")
const mongoose = require("mongoose")
const supertest = require("supertest")
const app = require("../app")
const helper = require("./test_helper")
const User = require("../models/user")

const api = supertest(app)

describe("when there is initially one user in db", () => {
  beforeEach(async () => {
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash("sekret", 10)
    const user = new User({ username: "root", passwordHash })

    await user.save()
  })

  test("users are returned as json without password hashes", async () => {
    const response = await api
      .get("/api/users")
      .expect(200)
      .expect("Content-Type", /application\/json/)

    assert.strictEqual(response.body.length, 1)
    assert.strictEqual(response.body[0].passwordHash, undefined)
  })

  test("creation succeeds with a fresh username", async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      username: "mluukkai",
      name: "Matti Luukkainen",
      password: "salainen",
    }

    await api
      .post("/api/users")
      .send(newUser)
      .expect(201)
      .expect("Content-Type", /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

    const usernames = usersAtEnd.map(u => u.username)
    assert(usernames.includes(newUser.username))
  })

  test("creation fails with proper statuscode and message if username already taken", async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      username: "root",
      name: "Superuser",
      password: "salainen",
    }

    const result = await api
      .post("/api/users")
      .send(newUser)
      .expect(400)
      .expect("Content-Type", /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert(result.body.error.includes("expected `username` to be unique"))

    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test("creation fails with proper statuscode and message if username is missing", async () => {
    const usersAtStart = await helper.usersInDb()

    const result = await api
      .post("/api/users")
      .send({ name: "No Username", password: "salainen" })
      .expect(400)
      .expect("Content-Type", /application\/json/)

    assert(result.body.error.includes("`username` is required"))

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test("creation fails with proper statuscode and message if username is too short", async () => {
    const usersAtStart = await helper.usersInDb()

    const result = await api
      .post("/api/users")
      .send({ username: "ml", name: "Short", password: "salainen" })
      .expect(400)
      .expect("Content-Type", /application\/json/)

    assert(result.body.error.includes("shorter than the minimum allowed"))

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test("creation fails with proper statuscode and message if password is missing", async () => {
    const usersAtStart = await helper.usersInDb()

    const result = await api
      .post("/api/users")
      .send({ username: "mluukkai", name: "Matti Luukkainen" })
      .expect(400)
      .expect("Content-Type", /application\/json/)

    assert(result.body.error.includes("password must be at least 3"))

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test("creation fails with proper statuscode and message if password is too short", async () => {
    const usersAtStart = await helper.usersInDb()

    const result = await api
      .post("/api/users")
      .send({
        username: "mluukkai",
        name: "Matti Luukkainen",
        password: "sa",
      })
      .expect(400)
      .expect("Content-Type", /application\/json/)

    assert(result.body.error.includes("password must be at least 3"))

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })
})

after(async () => {
  await mongoose.connection.close()
})
