const { test, expect } = require('@playwright/test')

test('Test 1', async ({ page }) => {

    await page.goto('https://www.amazon.in/');
    await expect(page).toHaveURL('https://www.amazon.in/');
});

test('Test 2', async ({ page }) => {

    await page.goto('https://www.swiggy.com/restaurants');
    await expect(page).toHaveTitle('Order Food & Groceries. Discover the best restaurants. Swiggy it!');
});

test('Test 3', async ({ page }) => {

    await page.goto('https://in.bookmyshow.com/');
    await expect(page).toHaveURL('https://in.bookmyshow.com/');
});