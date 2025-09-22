const { test, expect } = require('@playwright/test')

test('Handle Checkboxes', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // single checkbox

    //await page.locator('//input[@id="checkBoxOption1"]').check();
    // await page.check('//input[@id="checkBoxOption1"]');
    // await page.uncheck('//input[@id="checkBoxOption1"]');

    // await expect(await page.locator('//input[@id="checkBoxOption1"]')).not.toBeChecked();
    // await expect(await page.locator('//input[@id="checkBoxOption1"]').isChecked()).toBeTruthy();
    // await expect(await page.locator('//input[@id="checkBoxOption2"]').isChecked()).toBeFalsy();

    // Multiple Checkboxes

    const checkBoxLocators = [
        '//input[@id="checkBoxOption1"]',
        '//input[@id="checkBoxOption2"]',
        '//input[@id="checkBoxOption3"]'
    ];

    for(const locator of checkBoxLocators) {
        await page.locator(locator).check();
    };

    for(const locator of checkBoxLocators) {
        if(await page.locator(locator).isChecked()) {
            await page.locator(locator).uncheck();
        }
    }
    await page.waitForTimeout(2000);
});