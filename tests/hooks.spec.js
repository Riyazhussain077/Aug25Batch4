const { test, expect } = require('@playwright/test')

test('Home page Test', async ({ page }) => {

    await page.goto('https://demoblaze.com/');

    // Login Page

    await page.locator('#login2').click();
    await page.locator('[id="loginusername"]').fill('pavanol');
    await page.fill('#loginpassword', 'test@123');
    await page.click("//button[text()='Log in']");

    // Home Page

    const products = await page.locator('.card-title');
    await expect(products).toHaveCount(9);

    // Logout Page

    await page.click('//a[contains(@id,"ogout2")]');

});


test('Add product to Cart', async ({ page }) => {

    await page.goto('https://demoblaze.com/');

    // Login Page

    await page.locator('#login2').click();
    await page.locator('[id="loginusername"]').fill('pavanol');
    await page.fill('#loginpassword', 'test@123');
    await page.click("//button[text()='Log in']");

    // Add product to Cart

    await page.locator('//a[text()="Sony xperia z5"]').click();
    await page.locator('//a[normalize-space()="Add to cart"]').click();

    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Product added')
        await dialog.accept();
    });

    // Logout Page

    await page.click('//a[contains(@id,"ogout2")]');


});