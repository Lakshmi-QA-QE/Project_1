import { test, expect } from '@playwright/test'

test.describe('Login tests', () => {
	test('should login with valid credentials', async ({ page }) => {
		// Replace URL and selectors with your app's values
		await page.goto('https://example.com/login')

		await page.fill('input[name="email"]', 'user@example.com')
		await page.fill('input[name="password"]', 'Password123')
		await page.click('button[type="submit"]')

		// Assert successful navigation or presence of a logout/profile element
		await expect(page).toHaveURL(/dashboard|welcome|home/)
		await expect(page.locator('text=Logout')).toBeVisible()
	})
})