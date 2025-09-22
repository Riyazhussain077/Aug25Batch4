const { test, expect } = require('@playwright/test')

test('Handle IFrames', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frame3 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
    await frame3.locator('[name="mytext3"]').fill('Welcome');

    const childFrames = await frame3.childFrames();
    await childFrames[0].locator('//div[@id="i6"]/div/div').check();


    await page.waitForTimeout(3000);
});