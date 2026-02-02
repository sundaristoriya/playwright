const{test,expect} = require('@playwright/test')

test('Radiobutton',async({page})=>{

        await page.goto('https://testautomationpractice.blogspot.com/');

        //readio button
        await page.locator('input#male').check(); // it wil select male radio button
        await page.locator('input#female')
        
        //another apporch
       // await page.check('input#male');

       //verify the radio button check or not
         await expect(page.locator('input#male')).toBeChecked();
        // await expect(await page.locator('input#female')).toBeChecked();

        await expect(page.locator('input#male').isChecked()).toBeTruthy();
        await expect(await page.locator('input#female').isChecked()).toBeFalsy();

});