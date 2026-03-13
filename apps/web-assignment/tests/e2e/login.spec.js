import { test, expect } from '@playwright/test'

test.describe('Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should display login page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Sign In')
    await expect(page.locator('[data-cy="username"]')).toBeVisible()
    await expect(page.locator('[data-cy="password"]')).toBeVisible()
    await expect(page.locator('[data-cy="login"]')).toBeVisible()
  })

  test('should have pre-filled credentials', async ({ page }) => {
    const username = page.locator('[data-cy="username"] input')
    const password = page.locator('[data-cy="password"] input')
    
    await expect(username).toHaveValue('test')
    await expect(password).toHaveValue('test')
  })

  test('should login successfully with OTP', async ({ page }) => {
    // Click login button
    await page.locator('[data-cy="login"]').click()
    
    // Wait for OTP form
    await expect(page.locator('h1')).toContainText('Enter OTP', { timeout: 5000 })
    
    // Check OTP input is visible and pre-filled
    const otpInput = page.locator('[data-cy="pin"] input')
    await expect(otpInput).toBeVisible()
    await expect(otpInput).toHaveValue('111111')
    
    // Click OTP button
    await page.locator('[data-cy="otp"]').click()
    
    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 })
  })

  test('should show error with wrong credentials', async ({ page }) => {
    // Clear and enter wrong credentials
    await page.locator('[data-cy="username"] input').clear()
    await page.locator('[data-cy="username"] input').fill('wronguser')
    
    await page.locator('[data-cy="password"] input').clear()
    await page.locator('[data-cy="password"] input').fill('wrongpass')
    
    // Click login
    await page.locator('[data-cy="login"]').click()
    
    // Should show error message
    await expect(page.locator('text=/incorrect|error|failed/i')).toBeVisible({ timeout: 5000 })
  })

  test('should use force login', async ({ page }) => {
    // Check force login checkbox
    await page.locator('text=Force Login').click()
    
    // Click login
    await page.locator('[data-cy="login"]').click()
    
    // Should redirect to dashboard immediately
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 5000 })
  })
})

test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/')
    await page.locator('text=Force Login').click()
    await page.locator('[data-cy="login"]').click()
    await page.waitForURL(/.*dashboard/)
  })

  test('should display dashboard', async ({ page }) => {
    await expect(page.locator('text=/dashboard/i')).toBeVisible()
  })

  test('should have navigation menu', async ({ page }) => {
    // Check if navigation exists
    const nav = page.locator('nav, .ant-menu, [role="navigation"]')
    await expect(nav).toBeVisible()
  })
})
