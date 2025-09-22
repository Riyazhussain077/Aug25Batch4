const { test, expect } = require('@playwright/test')

test('Handle Dropdown', async ({ page }) => {


    await page.goto('https://testautomationpractice.blogspot.com/');

    // Multiple ways to select option from the dropdown

    // await page.locator('#country').selectOption({ label: 'Canada' }); // label in visible text
    // await page.locator('#country').selectOption("United Kingdom"); // Visible text
    // await page.locator('#country').selectOption({value: "japan"}); // by using value
    // await page.locator('#country').selectOption({index : 7}); // by using index
    // await page.selectOption('#country' , 'Australia'); // by text



    // Assertions

    // 1) check the number of options in the dropdown    -> Method 1

    // const options = await page.locator('#country option');
    // await expect(options).toHaveCount(10);


    // 2) check the number of options in the dropdown    -> Method 2


    // const options = await page.$$('#country option');
    // console.log("Number of Options:" , options.length);
    // await expect(options.length).toBe(10);

    // 3) check the presence of options in the dropdown  - method 1

    // const content = await page.locator('#country').textContent();
    // await expect(content.includes('USA')).toBeFalsy();

    // 4) check the presence of options in the dropdown   - method 2 - using loop


    // const options = await page.$$('#country option');
    // for (const option of options) {
    //     console.log(await option.textContent());
    //     let value = await option.textContent();
    //     if (value.includes('Australia')) {
    //         break;
    //     }

    // }


    // 5) Select option from dropdown using loop

    
    const options = await page.$$('#country option');
    for (const option of options) {
    
        let value = await option.textContent();
        if (value.includes('australia')) {
            await page.selectOption('#country' , value);
            break;
        }

    }
    await page.waitForTimeout(2000);
});