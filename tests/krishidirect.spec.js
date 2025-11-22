// tests/krishidirect.spec.js
import { test, expect } from '@playwright/test';

const baseUrl = process.env.BASE_URL || 'http://localhost:3000';

test.describe('KrishiDirect end‑to‑end flow', () => {
  test('Add a new crop and see it in marketplace', async ({ page }) => {
    await page.goto(`${baseUrl}/farmer/dashboard`);
    await expect(page.locator('form')).toBeVisible();
    await page.fill('input[name="name"]', 'Test Crop');
    await page.fill('input[name="price"]', '123');
    await page.fill('input[name="quantity"]', '10kg');
    await page.fill('input[name="location"]', 'Test Village');
    await page.click('button:has-text("Publish Listing")');
    const listingCard = page.locator('text=Test Crop').first();
    await expect(listingCard).toBeVisible({ timeout: 5000 });
    await page.goto(`${baseUrl}/marketplace`);
    const marketCard = page.locator('text=Test Crop').first();
    await expect(marketCard).toBeVisible({ timeout: 5000 });
  });

  test('Edit order details and verify update', async ({ page }) => {
    await page.goto(`${baseUrl}/farmer/dashboard`);
    const editButton = page.locator('button:has-text("✏️ Edit Details")').first();
    await editButton.click();
    await expect(page.locator('textarea')).toBeVisible();
    await expect(page.locator('input[type="tel"]')).toBeVisible();
    await page.fill('textarea', 'New Address 123');
    await page.fill('input[type="tel"]', '+91 99999 88888');
    await page.click('button:has-text("Save Changes")');
    const viewButton = page.locator('button:has-text("📄 View Details")').first();
    await viewButton.click();
    await expect(page.locator('text=New Address 123')).toBeVisible();
    await expect(page.locator('text=+91 99999 88888')).toBeVisible();
    await page.click('button:has-text("Close")');
  });

  test('Cancel an order and verify status', async ({ page }) => {
    await page.goto(`${baseUrl}/farmer/dashboard`);
    // Ensure the cancel button is visible before clicking
    const cancelButton = page.locator('button:has-text("✖ Cancel")').first();
    await expect(cancelButton).toBeVisible({ timeout: 5000 });
    await cancelButton.click();
    // Wait for the modal header to ensure it's open
    await expect(page.locator('h2:has-text("⚠️ Cancel Order")')).toBeVisible({ timeout: 5000 });
    // Wait for confirmation button to be visible
    const confirmButton = page.locator('button:has-text("Yes, Cancel Order")').first();
    await expect(confirmButton).toBeVisible({ timeout: 5000 });
    // Force click to ensure it registers
    await confirmButton.click({ force: true });
    // Verify status badge updates to Cancelled
    await expect(page.locator('text=Cancelled')).toBeVisible({ timeout: 5000 });
  });
});
