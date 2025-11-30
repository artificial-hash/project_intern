import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should load the home page with map', async ({ page }) => {
    await page.goto('/');
    
    // Check for header
    await expect(page.getByRole('heading', { name: /AOI Creation Tool/i })).toBeVisible();
    
    // Check for sidebar
    await expect(page.getByText(/Layer Control/i)).toBeVisible();
    
    // Wait for map container to be present
    await expect(page.locator('.maplibregl-canvas')).toBeVisible({ timeout: 10000 });
  });

  test('should navigate to layers page', async ({ page }) => {
    await page.goto('/');
    
    // Click on Layers navigation link
    await page.getByRole('link', { name: /Layers/i }).click();
    
    // Verify layers page loaded
    await expect(page.getByRole('heading', { name: /Layer Management/i })).toBeVisible();
    await expect(page.getByText(/Satellite Imagery/i)).toBeVisible();
  });

  test('should navigate to settings page', async ({ page }) => {
    await page.goto('/');
    
    // Click on Settings navigation link
    await page.getByRole('link', { name: /Settings/i }).click();
    
    // Verify settings page loaded
    await expect(page.getByRole('heading', { name: /^Settings$/i })).toBeVisible();
    await expect(page.getByText(/Map Settings/i)).toBeVisible();
  });

  test('should highlight active navigation item', async ({ page }) => {
    await page.goto('/');
    
    // Check that Map View is active on home page
    const mapViewLink = page.getByRole('link', { name: /Map View/i });
    await expect(mapViewLink).toHaveClass(/text-primary/);
  });
});
