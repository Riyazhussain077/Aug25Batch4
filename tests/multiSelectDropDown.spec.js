const { test, expect } = require('@playwright/test')

test('Handle DropDown', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Select Multiple options from the dropdown
    //await page.selectOption('#colors', ['Blue', 'White', 'Yellow']);
    // Assertions

    // 1) check number of options in dropdown

    // const options = await page.locator('#colors option');
    // await expect(options).toHaveCount(7);

    // 2) Check number of options in dropdown with arraymethod

    const options = await page.$$('#colors option');
    console.log("Number of options:", options.length);
    await expect(options.length).toBe(7);

    // 3) check presnece of values in the dropdown

    const content = await page.locator('#colors').textContent();
    // await expect(content.includes('Black')).toBeTruthy();
    await expect(content.includes('Black')).toBeFalsy();

    await page.waitForTimeout(2000);
});