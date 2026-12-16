import { test, expect } from "@playwright/test"
import {
  resetDatabase,
  createUser,
  apiLogin,
  createBlogViaApi,
  login,
  createBlog,
} from "./test_helper.js"

const user = {
  username: "mluukkai",
  name: "Matti Luukkainen",
  password: "salainen",
}

test.describe("Blog app", () => {
  test.beforeEach(async ({ request, page }) => {
    await resetDatabase(request)
    await createUser(request, user)
    await page.goto("/")
  })

  test("login succeeds with correct credentials", async ({ page }) => {
    await login(page, user)

    await expect(
      page.getByRole("button", { name: "logout" }),
    ).toBeVisible()
  })

  test("login fails with wrong credentials", async ({ page }) => {
    await page.getByRole("link", { name: "login", exact: true }).click()
    const inputs = page.locator("form input")
    await inputs.nth(0).fill(user.username)
    await inputs.nth(1).fill("wrong")
    await page.getByRole("button", { name: "login" }).click()

    await expect(
      page.getByText("wrong username or password"),
    ).toBeVisible()
    await expect(page.getByRole("button", { name: "logout" })).toHaveCount(
      0,
    )
  })

  test.describe("when logged in", () => {
    test.beforeEach(async ({ page }) => {
      await login(page, user)
    })

    test("a new blog can be created", async ({ page }) => {
      await createBlog(page, {
        title: "Type wars",
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
      })

      await expect(page).toHaveURL("/")
      await expect(
        page.getByRole("link", { name: "Type wars by Robert C. Martin" }),
      ).toBeVisible()
    })

    test.describe("and a blog exists", () => {
      test.beforeEach(async ({ request, page }) => {
        const { token } = await apiLogin(request, user)
        await createBlogViaApi(request, token, {
          title: "React patterns",
          author: "Michael Chan",
          url: "https://reactpatterns.com/",
        })
        await page.reload()
        await page.getByRole("link", { name: "React patterns" }).click()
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
          page.getByRole("link", { name: "React patterns" }),
        ).toHaveCount(0)
      })
    })
  })
})
