const { test, expect } = require('@playwright/test')

test('Date Pickers', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // await page.fill('//input[@id="datepicker"]', '09/17/2025');

    // Date Pickers

    const year = '2000'
    const month = 'August'
    const date = '12'

    await page.click('[id="datepicker"]'); // opens calender

    while (true) {
        const currentYear = await page.locator('//span[@class="ui-datepicker-year"]').textContent();
        const currentMonth = await page.locator('//span[@class="ui-datepicker-month"]').textContent();

        if (currentYear == year && currentMonth == month) {
            break;
        }
        //await page.locator('//a[@title="Next"]').click(); // next
        await page.locator('//a[@title="Prev"]').click(); // past
    }

    const dates = await page.$$('//a[@class="ui-state-default"]');

    // data selecting using loop

    // for(const dt of dates) {
    //     if(await dt.textContent() == date) {
    //         await dt.click();
    //         break;
    //     }
    // }

    // Date selection - without loop

    //await page.locator('//a[@class="ui-state-default"][text()="20"]').click();

    await page.locator(`//a[@class="ui-state-default"][text()='${date}']`).click();

    await page.waitForTimeout(3000);
});