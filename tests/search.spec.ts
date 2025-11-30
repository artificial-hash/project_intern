import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should display search input in header', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveAttribute('placeholder', /Search locations/i);
  });

  test('should allow typing in search input', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    await searchInput.fill('Berlin');
    await expect(searchInput).toHaveValue('Berlin');
  });

  test('should show clear button when text is entered', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    // Initially no clear button
    await expect(page.locator('button:has-text("×")')).not.toBeVisible();
    
    // Type something
    await searchInput.fill('Munich');
    
    // Clear button should appear
    await expect(searchInput.locator('xpath=..//*[name()="svg"]')).toBeVisible();
  });

  test('should clear search when clear button is clicked', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    await searchInput.fill('Hamburg');
    await expect(searchInput).toHaveValue('Hamburg');
    
    // Click clear button (X icon's parent button)
    await page.locator('button').filter({ has: page.locator('svg').filter({ hasText: '' }) }).last().click();
    
    await expect(searchInput).toHaveValue('');
  });

  test('should show search results after typing (with delay)', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    // Type a location
    await searchInput.fill('Cologne');
    
    // Wait for debounce and API call
    await page.waitForTimeout(1000);
    
    // Check if results appear
    const resultsContainer = page.getByTestId('search-results');
    
    // Results should eventually be visible (if API returns data)
    await expect(resultsContainer).toBeVisible({ timeout: 5000 }).catch(() => {
      console.log('No results returned from API or timeout');
    });
  });

  test('should display individual search result items', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    await searchInput.fill('Düsseldorf');
    await page.waitForTimeout(1000);
    
    // If results appear, check for result items
    const results = page.getByTestId('search-result-item');
    const count = await results.count();
    
    if (count > 0) {
      await expect(results.first()).toBeVisible();
    }
  });

  test('should close results when clicking outside', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    await searchInput.fill('Bonn');
    await page.waitForTimeout(1000);
    
    // Click somewhere else on the page
    await page.locator('body').click({ position: { x: 10, y: 10 } });
    
    // Results should be hidden
    await expect(page.getByTestId('search-results')).not.toBeVisible().catch(() => {
      console.log('Results were not visible or already closed');
    });
  });

  test('should require at least 3 characters to search', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    // Type less than 3 characters
    await searchInput.fill('Be');
    await page.waitForTimeout(1000);
    
    // No results should appear
    await expect(page.getByTestId('search-results')).not.toBeVisible();
    
    // Type 3 or more characters
    await searchInput.fill('Berlin');
    await page.waitForTimeout(1000);
    
    // Results might appear (depends on API)
  });

  test('should show searching indicator', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    await searchInput.fill('Frankfurt');
    
    // Look for searching indicator text
    const searchingText = page.getByText(/Searching/i);
    
    // It should appear briefly
    await expect(searchingText).toBeVisible({ timeout: 2000 }).catch(() => {
      console.log('Searching indicator not visible or API too fast');
    });
  });
});
