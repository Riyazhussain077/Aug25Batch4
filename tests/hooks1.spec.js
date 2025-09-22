const { test, expect } = require('@playwright/test')

let page;

test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();

    await page.goto('https://demoblaze.com/');
    await page.locator('#login2').click();
    await page.locator('[id="loginusername"]').fill('pavanol');
    await page.fill('#loginpassword', 'test@123');
    await page.click("//button[text()='Log in']");

});

test.afterEach(async () => {

    await page.click('//a[contains(@id,"ogout2")]');

});

test('Home page Test', async () => {

    const products = await page.locator('.card-title');
    await expect(products).toHaveCount(9);

});


test('Add product to Cart', async () => {


    await page.locator('//a[text()="Sony xperia z5"]').click();
    await page.locator('//a[normalize-space()="Add to cart"]').click();

    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Product added')
        await dialog.accept();
    });

});