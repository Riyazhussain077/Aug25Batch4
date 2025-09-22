const { test, expect } = require('@playwright/test')

test('KeyBoard Action', async ({ page }) => {

    await page.goto('https://gotranscript.com/text-compare');

    //await page.locator('[name="text1"]').fill('Good Afternoon');
    await page.fill('[name="text1"]', 'Good Afternoon');

    // KeyBoard Actions

    // Ctrl + A

    await page.keyboard.press('Control+A');

    // Ctrl + C

    await page.keyboard.press('Control+C');

    // TAB

    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    // Ctrl + V
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(2000);

});