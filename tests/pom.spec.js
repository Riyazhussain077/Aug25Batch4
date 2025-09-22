const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
const { CartPage } = require('../pages/CartPage');


test('POM', async ({ page }) => {

    // LOG IN

    const login = new LoginPage(page);
    await login.gotoLoginButton();
    await login.login('pavanol', 'test@123');
    await page.waitForTimeout(2000);

    // Home page

    const home = new HomePage(page);
    await home.addProductToCart('Sony xperia z5');
    await page.waitForTimeout(3000);
    await home.goToCart();

    // Cart Page

    const cart = new CartPage(page);
    await page.waitForTimeout(3000);
    const status = await cart.checkProductIncart('Sony xperia z5');
    await expect(status).toBe(true);
});