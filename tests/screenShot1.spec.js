const {test,expect} = require ('@playwright/test')

test('Page ScreenShot' , async ({page}) => {


    await page.goto('https://www.amazon.in/');
    await page.screenshot({path : 'tests/screenShots/' + Date.now() + 'HomePage.png'});

});

test.only('Full ScreenShot' , async ({page}) => {


    await page.goto('https://www.amazon.in/');
    await page.screenshot({path : 'tests/screenShots/' + Date.now() + 'FullPage.png' , fullPage:true});

});


test.only('Element ScreenShot' , async ({page}) => {


    await page.goto('https://www.amazon.in/');
    await page.locator('//img[@alt="Figurines, vases & more"]')
    .screenshot({path : 'tests/screenShots/' + Date.now() + 'SelectItem.png'});

});

