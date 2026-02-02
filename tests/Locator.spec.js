const {test,expect} = require('@playwright/test')

test('Location', async({page})=>{

    //launch URL
    await page.goto('https://demoblaze.com/');


    // Click on login button  - property 

    await page.locator('id=login2').click();
    //await page.click('id=login2') -> this another method.

    //porvide user name  -> Css
    await page.locator('#loginusername').fill('pavanol');

    // > this another method.
    //  await page.fill('#loginusername', 'pavanol);
   // await page.type('#loginusername','pavanol);

    await page.locator('#loginpassword').fill('test@123')

    //click on login button -> xpath

    await page.click("//button[normalize-space()='Log in']");

    //verify logout button presence
    const logoutlink = await page.locator("//a[normalize-space()='Log out']");
    
    await expect(logoutlink).toBeVisible();

    await page.waitForTimeout(1000);
    await page.close();


})  

