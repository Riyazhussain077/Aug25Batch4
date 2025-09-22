const {test,expect} = require ('@playwright/test');

test('Locators' , async ({page}) => {

    await page.goto('https://demoblaze.com/');

    // click on login button          -> CSS

    await page.locator('#login2').click(); 
    //await page.click('#login2');

    // Provide Username            -> CSS

    //await page.locator('#loginusername').fill('pavanol');
    await page.fill('#loginusername' , 'pavanol');

    // Provide password            -> CSS

    await page.locator('#loginpassword').fill('test@123');
    //await page.fill('#loginpassword' , 'test@123');

    // click on login button            -> Xpath

    //await page.locator('//button[text()="Log in"]').click();
    await page.click("//button[text()='Log in']");

    // verify the logout link       -> Xpath

    const logoutLink = await page.locator('//a[@id="logout2"]');
    await expect(logoutLink).toBeVisible();

    await page.waitForTimeout(2000);

});