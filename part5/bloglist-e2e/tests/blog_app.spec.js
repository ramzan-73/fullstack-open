import { test, expect } from '@playwright/test'
import { createBlog, loginWith } from './helper.js'

const { describe, beforeEach } = test

const BACKEND_URL = 'http://localhost:3003'

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post(`${BACKEND_URL}/api/testing/reset`)
    await request.post(`${BACKEND_URL}/api/users`, {
      data: {
        name: 'Primary User',
        username: 'primary',
        password: 'password123',
      },
    })
    await request.post(`${BACKEND_URL}/api/users`, {
      data: {
        name: 'Secondary User',
        username: 'secondary',
        password: 'password123',
      },
    })

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('Log in to application')).toBeVisible()
    await expect(page.getByTestId('username')).toBeVisible()
    await expect(page.getByTestId('password')).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'primary', 'password123')
      await expect(page.getByText('Primary User logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'primary', 'wrongpass')
      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('Primary User logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'primary', 'password123')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, {
        title: 'Playwright Testing',
        author: 'QA Engineer',
        url: 'https://example.com/pw',
      })

      await expect(page.getByText('Playwright Testing QA Engineer')).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, {
        title: 'Likeable Blog',
        author: 'Author One',
        url: 'https://example.com/like',
      })

      await page.getByRole('button', { name: 'view' }).click()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByTestId('likes-count')).toHaveText('1')
    })

    test('creator can delete their blog', async ({ page }) => {
      await createBlog(page, {
        title: 'Deletable Blog',
        author: 'Author Two',
        url: 'https://example.com/delete',
      })

      page.on('dialog', (dialog) => dialog.accept())
      await page.getByRole('button', { name: 'view' }).click()
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(
        page.getByText('Deletable Blog Author Two')
      ).not.toBeVisible()
    })

    test('only creator sees the remove button', async ({ page }) => {
      await createBlog(page, {
        title: 'Owner Only Blog',
        author: 'Primary Author',
        url: 'https://example.com/owner',
      })

      await page.getByRole('button', { name: 'logout' }).click()
      await loginWith(page, 'secondary', 'password123')

      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })

    test('blogs are ordered by likes descending', async ({ page }) => {
      await createBlog(page, {
        title: 'First Blog',
        author: 'Author A',
        url: 'https://example.com/1',
      })
      await createBlog(page, {
        title: 'Second Blog',
        author: 'Author B',
        url: 'https://example.com/2',
      })

      const secondItem = page
        .getByTestId('blog-item')
        .filter({ hasText: 'Second Blog' })
      await secondItem.getByRole('button', { name: 'view' }).click()
      await secondItem.getByRole('button', { name: 'like' }).click()
      await expect(secondItem.getByTestId('likes-count')).toHaveText('1')

      const firstRenderedBlog = page.getByTestId('blog-item').first()
      await expect(firstRenderedBlog).toContainText('Second Blog')
    })
  })
})
