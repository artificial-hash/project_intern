import { test, expect } from '@playwright/test';

test.describe('Integration Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.locator('.maplibregl-canvas').waitFor({ state: 'visible', timeout: 10000 });
  });

  test('should work together: toggle layers and activate drawing', async ({ page }) => {
    // Toggle satellite off
    await page.locator('#satellite-layer').click();
    await expect(page.locator('#satellite-layer')).not.toBeChecked();
    
    // Activate polygon drawing
    const polygonButton = page.getByTestId('draw-polygon-btn');
    await polygonButton.click();
    await expect(polygonButton).toHaveText(/Drawing Polygon/i);
    
    // Toggle satellite back on while drawing
    await page.locator('#satellite-layer').click();
    await expect(page.locator('#satellite-layer')).toBeChecked();
    
    // Drawing mode should still be active
    await expect(polygonButton).toHaveText(/Drawing Polygon/i);
  });

  test('should work together: search location and toggle layers', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    // Search for a location
    await searchInput.fill('Cologne Germany');
    await page.waitForTimeout(1500);
    
    // Toggle street layer off
    await page.locator('#street-layer').click();
    await expect(page.locator('#street-layer')).not.toBeChecked();
    
    // Search should still work
    await expect(searchInput).toHaveValue('Cologne Germany');
  });

  test('should work together: drawing and export workflow', async ({ page }) => {
    // Activate point drawing
    await page.getByTestId('draw-point-btn').click();
    
    // Export buttons should still be disabled (no drawings yet)
    await expect(page.getByTestId('export-geojson-btn')).toBeDisabled();
    
    // Clear button should be disabled
    await expect(page.getByTestId('clear-drawings-btn')).toBeDisabled();
  });

  test('should maintain UI state when switching between pages', async ({ page }) => {
    // Toggle satellite off
    await page.locator('#satellite-layer').click();
    
    // Navigate to layers page
    await page.getByRole('link', { name: /Layers/i }).click();
    await expect(page.getByRole('heading', { name: /Layer Management/i })).toBeVisible();
    
    // Navigate back to map
    await page.getByRole('link', { name: /Map View/i }).click();
    
    // Map should be visible again
    await page.locator('.maplibregl-canvas').waitFor({ state: 'visible', timeout: 10000 });
  });

  test('should handle multiple layer toggles in sequence', async ({ page }) => {
    const satelliteSwitch = page.locator('#satellite-layer');
    const streetSwitch = page.locator('#street-layer');
    
    // Toggle both off
    await satelliteSwitch.click();
    await streetSwitch.click();
    
    await expect(satelliteSwitch).not.toBeChecked();
    await expect(streetSwitch).not.toBeChecked();
    
    // Toggle both back on
    await satelliteSwitch.click();
    await streetSwitch.click();
    
    await expect(satelliteSwitch).toBeChecked();
    await expect(streetSwitch).toBeChecked();
  });

  test('should display all UI sections simultaneously', async ({ page }) => {
    // Header should be visible
    await expect(page.getByRole('heading', { name: /AOI Creation Tool/i })).toBeVisible();
    
    // Search should be visible
    await expect(page.getByTestId('search-input')).toBeVisible();
    
    // Sidebar should be visible
    await expect(page.getByText(/Layer Control/i)).toBeVisible();
    
    // Map should be visible
    await expect(page.locator('.maplibregl-canvas')).toBeVisible();
    
    // Navigation should be visible
    await expect(page.getByRole('link', { name: /Map View/i })).toBeVisible();
  });
});
