import { test, expect } from '@playwright/test';

test.describe('Authentication Enterprise Flow', () => {
  test('should navigate to login and show error on invalid credentials', async ({ page }) => {
    await page.goto('/login');
    
    // Check if the page is correctly rendered
    await expect(page.locator('h2')).toContainText('WELCOME BACK');
    
    // Fill credentials
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'wrongpassword');
    
    // Submit
    await page.click('button:has-text("Initialize Session")');
    
    // In our implementation, since the API doesn't exist yet, it should show an error
    await expect(page.locator('div:has-text("failed")')).toBeVisible();
  });

  test('should navigate to signup and show request access form', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.locator('h2')).toContainText('REQUEST ACCESS');
    
    await page.fill('input[placeholder="John"]', 'Expert');
    await page.fill('input[placeholder="Doe"]', 'Engineer');
    await page.fill('input[type="email"]', 'expert@devagent.ai');
    
    await expect(page.locator('button:has-text("Create Environment")')).toBeEnabled();
  });
});
