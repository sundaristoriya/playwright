const {test,expect} = require('@playwright/test')

test('checkbox', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //single checkbox
    await page.locator('input#monday').check();
    await expect(await page.locator('input#monday')).toBeChecked();
    await expect(await page.locator('input#monday').isChecked()).toBeTruthy();


    //to verify unchecked
   await expect(await page.locator('input#sunday').isChecked()).toBeFalsy(); 
 
   //how to handle mutiple check box

   const checkboxelocators = ['input#monday', 'input#sunday', 'input#saturday'];


   for(const locator of checkboxelocators) //select multiple checkboxes
    
    {
        await page.locator(locator).check();

   }

   await page.waitForTimeout(3000);

   for(const locator of checkboxelocators) //unselect mulitiple checkboxes which are already slected
    
    {
        if(await page.locator(locator).isChecked()){

        await page.locator(locator).uncheck();

        }
   }



    await page.waitForTimeout(3000);

});