const {test,expect} = require('@playwright/test')

test('inputbox',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //inputbox - visible or not
    await expect(await page.locator('input#name')).toBeVisible();

    //inputbox is empty or not
    await expect(await page.locator('input#name')).toBeEmpty();

    //inputbox is editable or not 
    await expect(await page.locator('input#name')).toBeEditable();

    //inputbox is enable or not

    await expect(await page.locator('input#name')).toBeEnabled();

    //inputbox -firstname
     await page.locator('input#name').fill('Sundar');

    // pauseing the execution 
    await page.waitForTimeout(2000);

})