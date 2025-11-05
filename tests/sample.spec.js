const { test, expect } = require('./playwright.setup');

test.describe('Sample HTML Page Tests', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to the page served by the local server
        await page.goto('http://localhost:3000');
    });

    test('should load the page successfully', async ({ page }) => {
        // Check that the page title is correct
        await expect(page).toHaveTitle('Sample Test Page');
        
        // Check that the main heading is visible
        await expect(page.locator('h1')).toContainText('Welcome to the Sample Test Page');
    });

    test('should display all page elements', async ({ page }) => {
        // Check for the input field
        await expect(page.locator('#nameInput')).toBeVisible();
        
        // Check for buttons
        await expect(page.locator('#submitBtn')).toBeVisible();
        await expect(page.locator('#resetBtn')).toBeVisible();
        
        // Check for list items
        const listItems = page.locator('ul li');
        await expect(listItems).toHaveCount(3);
    });

    test('should submit name and display message', async ({ page }) => {
        // Fill in the name input
        await page.fill('#nameInput', 'John Doe');
        
        // Click the submit button
        await page.click('#submitBtn');
        
        // Check that the message is displayed
        await expect(page.locator('#message')).toBeVisible();
        await expect(page.locator('#message')).toContainText('Hello, John Doe!');
    });

    test('should show error message when submitting empty name', async ({ page }) => {
        // Click submit without entering a name
        await page.click('#submitBtn');
        
        // Check that error message is displayed
        await expect(page.locator('#message')).toBeVisible();
        await expect(page.locator('#message')).toContainText('Please enter your name first');
    });

    test('should reset the form', async ({ page }) => {
        // Fill in the name and submit
        await page.fill('#nameInput', 'Jane Smith');
        await page.click('#submitBtn');
        
        // Verify message is visible
        await expect(page.locator('#message')).toBeVisible();
        
        // Click reset
        await page.click('#resetBtn');
        
        // Verify input is cleared and message is hidden
        await expect(page.locator('#nameInput')).toHaveValue('');
        await expect(page.locator('#message')).not.toBeVisible();
    });

    test('should interact with form elements', async ({ page }) => {
        // Test input field interaction
        const input = page.locator('#nameInput');
        await input.fill('Test User');
        await expect(input).toHaveValue('Test User');
        
        // Test button clicks
        await expect(page.locator('#submitBtn')).toBeEnabled();
        await expect(page.locator('#resetBtn')).toBeEnabled();
    });

    test('should load and display items from mocked API using MSW', async ({ network, page }) => {
        // MSW is already set up via the network fixture
        // Navigate to the page
        await page.goto('http://localhost:3000');

        // Click the load items button
        await page.click('#loadItemsBtn');

        // Wait for the items list to be visible
        await expect(page.locator('#itemsList')).toBeVisible();

        // Verify all items are displayed
        const listItems = page.locator('#itemsList li');
        await expect(listItems).toHaveCount(4);

        // Verify the content of the items
        await expect(listItems.nth(0)).toContainText('Item 1 - First sample item');
        await expect(listItems.nth(1)).toContainText('Item 2 - Second sample item');
        await expect(listItems.nth(2)).toContainText('Item 3 - Third sample item');
        await expect(listItems.nth(3)).toContainText('Item 4 - Fourth sample item');
    });
});

