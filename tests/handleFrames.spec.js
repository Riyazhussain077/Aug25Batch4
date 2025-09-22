const { test, expect } = require('@playwright/test')

test('Frames', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    // Total Frames

    const allFrames = await page.frames();
    console.log("Number of Frames:", allFrames.length);

    // Approach 1 : Using name or url

    //const frameName = await page.frame('name'); // If name is present,we can use this..
    // const frame1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' });
    // await frame1.fill('[name="mytext1"]', 'Hello All');

    // Approach 2 : Using Frame locator

    const frame1 = await page.frameLocator('//frame[@src="frame_1.html"]').locator('[name="mytext1"]');
    frame1.fill('Good Afternoon');



    await page.waitForTimeout(2000);
});