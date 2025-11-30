import { test, expect } from '@playwright/test';

test.describe('Sidebar Functionality', () => {
  test('should display sidebar with layer controls', async ({ page }) => {
    await page.goto('/');
    
    // Check sidebar is visible
    await expect(page.getByText(/Layer Control/i)).toBeVisible();
    
    // Check for satellite layer toggle
    await expect(page.getByText(/Satellite Imagery/i)).toBeVisible();
    
    // Check for markers layer toggle
    await expect(page.getByText(/Markers/i)).toBeVisible();
  });

  test('should toggle satellite layer', async ({ page }) => {
    await page.goto('/');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    
    // Find the satellite layer switch
    const satelliteSwitch = page.locator('#satellite-layer');
    
    // Check initial state (should be checked)
    await expect(satelliteSwitch).toBeChecked();
    
    // Toggle off
    await satelliteSwitch.click();
    await expect(satelliteSwitch).not.toBeChecked();
    
    // Toggle back on
    await satelliteSwitch.click();
    await expect(satelliteSwitch).toBeChecked();
  });

  test('should display drawing tools', async ({ page }) => {
    await page.goto('/');
    
    // Check for drawing tools section
    await expect(page.getByText(/Drawing Tools/i)).toBeVisible();
    
    // Check for specific tools
    await expect(page.getByRole('button', { name: /Draw AOI Polygon/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Add Point/i })).toBeVisible();
  });
});
