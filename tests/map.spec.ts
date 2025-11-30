import { test, expect } from '@playwright/test';

test.describe('Map Functionality', () => {
  test('should render map canvas', async ({ page }) => {
    await page.goto('/');
    
    // Wait for map to load
    const mapCanvas = page.locator('.maplibregl-canvas');
    await expect(mapCanvas).toBeVisible({ timeout: 10000 });
    
    // Check that map controls are present
    await expect(page.getByTitle('Zoom In')).toBeVisible();
    await expect(page.getByTitle('Zoom Out')).toBeVisible();
    await expect(page.getByTitle('Reset View')).toBeVisible();
  });

  test('should have zoom controls that work', async ({ page }) => {
    await page.goto('/');
    
    // Wait for map to load
    await page.locator('.maplibregl-canvas').waitFor({ state: 'visible', timeout: 10000 });
    
    // Click zoom in button
    const zoomInButton = page.getByTitle('Zoom In');
    await zoomInButton.click();
    
    // Click zoom out button
    const zoomOutButton = page.getByTitle('Zoom Out');
    await zoomOutButton.click();
    
    // Click reset view button
    const resetButton = page.getByTitle('Reset View');
    await resetButton.click();
  });

  test('should display loading state initially', async ({ page }) => {
    await page.goto('/');
    
    // Check for loading indicator
    await expect(page.getByText(/Loading map/i)).toBeVisible();
  });
});
