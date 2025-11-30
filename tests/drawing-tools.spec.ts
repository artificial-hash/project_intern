import { test, expect } from '@playwright/test';

test.describe('Drawing Tools', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    // Wait for map to fully load
    await page.locator('.maplibregl-canvas').waitFor({ state: 'visible', timeout: 10000 });
  });

  test('should display all drawing tool buttons', async ({ page }) => {
    await expect(page.getByTestId('draw-point-btn')).toBeVisible();
    await expect(page.getByTestId('draw-line-btn')).toBeVisible();
    await expect(page.getByTestId('draw-polygon-btn')).toBeVisible();
    await expect(page.getByTestId('clear-drawings-btn')).toBeVisible();
  });

  test('should activate point drawing mode', async ({ page }) => {
    const pointButton = page.getByTestId('draw-point-btn');
    
    await pointButton.click();
    await expect(pointButton).toHaveText(/Drawing Point/i);
    
    // Click again to deactivate
    await pointButton.click();
    await expect(pointButton).toHaveText(/Draw Point/i);
  });

  test('should activate line drawing mode', async ({ page }) => {
    const lineButton = page.getByTestId('draw-line-btn');
    
    await lineButton.click();
    await expect(lineButton).toHaveText(/Drawing Line/i);
    
    // Click again to deactivate
    await lineButton.click();
    await expect(lineButton).toHaveText(/Draw Line/i);
  });

  test('should activate polygon drawing mode', async ({ page }) => {
    const polygonButton = page.getByTestId('draw-polygon-btn');
    
    await polygonButton.click();
    await expect(polygonButton).toHaveText(/Drawing Polygon/i);
    
    // Click again to deactivate
    await polygonButton.click();
    await expect(polygonButton).toHaveText(/Draw Polygon/i);
  });

  test('should switch between drawing modes', async ({ page }) => {
    const pointButton = page.getByTestId('draw-point-btn');
    const lineButton = page.getByTestId('draw-line-btn');
    
    // Activate point mode
    await pointButton.click();
    await expect(pointButton).toHaveText(/Drawing Point/i);
    
    // Switch to line mode
    await lineButton.click();
    await expect(lineButton).toHaveText(/Drawing Line/i);
    await expect(pointButton).toHaveText(/Draw Point/i);
  });

  test('should have clear button disabled initially', async ({ page }) => {
    const clearButton = page.getByTestId('clear-drawings-btn');
    await expect(clearButton).toBeDisabled();
  });

  test('should display export buttons', async ({ page }) => {
    await expect(page.getByTestId('export-geojson-btn')).toBeVisible();
    await expect(page.getByTestId('export-kml-btn')).toBeVisible();
    await expect(page.getByTestId('export-shp-btn')).toBeVisible();
  });

  test('should have export buttons disabled initially', async ({ page }) => {
    await expect(page.getByTestId('export-geojson-btn')).toBeDisabled();
    await expect(page.getByTestId('export-kml-btn')).toBeDisabled();
    await expect(page.getByTestId('export-shp-btn')).toBeDisabled();
  });

  test('should show drawing tools section header', async ({ page }) => {
    await expect(page.getByText(/Drawing Tools/i).first()).toBeVisible();
  });

  test('should show export data section header', async ({ page }) => {
    await expect(page.getByText(/Export Data/i)).toBeVisible();
  });
});
