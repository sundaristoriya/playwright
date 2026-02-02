const{test,expect}=require('@playwright/test')

test('frame Handling', async({page})=>{

    await page.goto('https://demo.automationtesting.in/Frames.html');
    await page.frameLocator('//div[@class="col-xs-6 col-xs-offset-5"]');

    await page.locator('//input[@type="text"]').fill('sundar');
    



});
