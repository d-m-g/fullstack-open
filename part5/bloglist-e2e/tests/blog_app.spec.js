const { test, expect, beforeEach, describe } = require("@playwright/test")
const { loginWith, createBlog } = require("./helper")

describe("Blog app", () => {
  beforeEach(async ({ page, request }) => {
    await request.post("/api/testing/reset")
    await request.post("/api/users", {
      data: {
        name: "Matti Luukkainen",
        username: "mluukkai",
        password: "salainen",
      },
    })

    await page.goto("/")
  })

  describe("Login", () => {
    test("succeeds with correct credentials", async ({ page }) => {
      await loginWith(page, "mluukkai", "salainen")

      await expect(
        page.getByText("Matti Luukkainen logged in"),
      ).toBeVisible()
      await expect(page).toHaveURL("/")
    })

    test("fails with wrong credentials", async ({ page }) => {
      await loginWith(page, "mluukkai", "wrong")

      await expect(
        page.getByText("wrong username or password"),
      ).toBeVisible()
      await expect(
        page.getByRole("button", { name: "logout" }),
      ).toHaveCount(0)
    })
  })

  describe("When logged in", () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, "mluukkai", "salainen")
    })

    test("a new blog can be created", async ({ page }) => {
      await createBlog(
        page,
        "Type wars",
        "Robert C. Martin",
        "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
      )

      await expect(page).toHaveURL("/")
      await expect(
        page.getByRole("link", { name: "Type wars by Robert C. Martin" }),
      ).toBeVisible()
    })

    describe("and a blog exists", () => {
      beforeEach(async ({ page }) => {
        await createBlog(
          page,
          "React patterns",
          "Michael Chan",
          "https://reactpatterns.com/",
        )
        await page
          .getByRole("link", { name: "React patterns by Michael Chan" })
          .click()
      })

      test("it can be liked", async ({ page }) => {
        await expect(page.getByText("likes 0")).toBeVisible()
        await page.getByRole("button", { name: "like" }).click()

        await expect(page.getByText("likes 1")).toBeVisible()
      })

      test("it can be deleted", async ({ page }) => {
        page.on("dialog", dialog => dialog.accept())
        await page.getByRole("button", { name: "remove" }).click()

        await expect(page).toHaveURL("/")
        await expect(
          page.getByRole("link", {
            name: "React patterns by Michael Chan",
          }),
        ).toHaveCount(0)
      })
    })
  })
})
