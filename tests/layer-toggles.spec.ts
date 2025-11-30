import { test, expect } from '@playwright/test';

test.describe('Layer Toggle Controls', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should display satellite layer toggle', async ({ page }) => {
    await expect(page.getByText(/Satellite Imagery/i)).toBeVisible();
    await expect(page.locator('#satellite-layer')).toBeVisible();
  });

  test('should display street layer toggle', async ({ page }) => {
    await expect(page.getByText(/Street Map/i)).toBeVisible();
    await expect(page.locator('#street-layer')).toBeVisible();
  });

  test('should toggle satellite layer on and off', async ({ page }) => {
    const satelliteSwitch = page.locator('#satellite-layer');
    
    // Initially checked
    await expect(satelliteSwitch).toBeChecked();
    
    // Toggle off
    await satelliteSwitch.click();
    await expect(satelliteSwitch).not.toBeChecked();
    
    // Wait a bit for map to update
    await page.waitForTimeout(500);
    
    // Toggle back on
    await satelliteSwitch.click();
    await expect(satelliteSwitch).toBeChecked();
  });

  test('should toggle street layer on and off', async ({ page }) => {
    const streetSwitch = page.locator('#street-layer');
    
    // Initially checked
    await expect(streetSwitch).toBeChecked();
    
    // Toggle off
    await streetSwitch.click();
    await expect(streetSwitch).not.toBeChecked();
    
    // Wait a bit for map to update
    await page.waitForTimeout(500);
    
    // Toggle back on
    await streetSwitch.click();
    await expect(streetSwitch).toBeChecked();
  });

  test('should maintain layer states independently', async ({ page }) => {
    const satelliteSwitch = page.locator('#satellite-layer');
    const streetSwitch = page.locator('#street-layer');
    
    // Turn off satellite
    await satelliteSwitch.click();
    await expect(satelliteSwitch).not.toBeChecked();
    await expect(streetSwitch).toBeChecked();
    
    // Turn off street
    await streetSwitch.click();
    await expect(satelliteSwitch).not.toBeChecked();
    await expect(streetSwitch).not.toBeChecked();
  });

  test('should show layer source information when enabled', async ({ page }) => {
    const satelliteSwitch = page.locator('#satellite-layer');
    
    // Check that info is visible when layer is on
    await expect(satelliteSwitch).toBeChecked();
    await expect(page.getByText(/WMS: NRW Geoserver/i)).toBeVisible();
    
    // Turn off and check info is hidden
    await satelliteSwitch.click();
    await expect(page.getByText(/WMS: NRW Geoserver/i)).not.toBeVisible();
  });
});
