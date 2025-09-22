const { test, expect } = require('@playwright/test')

test.skip('Alert With OK', async ({ page }) => {


    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enabling dialog Window Handler

    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    });

    await page.click('//button[@id="alertBtn"]');
    await page.waitForTimeout(3000);

});

test.skip('Confirm Alert', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    
    // Enabling dialog Window Handler

    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept(); // close by using ok button
        //await dialog.dismiss(); // close by using cancel
    });

    await page.click('//button[starts-with(@id,"con")]');
    await expect(page.locator('[id="demo"]')).toHaveText('You pressed OK!');
    await page.waitForTimeout(2000);
});

test('Prompt Alert', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    
    // Enabling dialog Window Handler

    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter');
        await dialog.accept('Syed'); // close by using ok button
        //await dialog.dismiss(); // close by using cancel
    });

    await page.click('//button[starts-with(@id,"pro")]');
    await expect(page.locator('[id="demo"]')).toHaveText('Hello Syed! How are you today?');
    await page.waitForTimeout(2000);
});



