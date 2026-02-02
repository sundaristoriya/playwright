const {test,expect} = require ('@playwright/test')

test("Handl multiple dropdowns",async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Select multiple option form multi select drop down

   // await page.selectOption('#colors',['Blue','Red','Yellow']);

 // Assertions 
//  1) Check number of options in dropdown

   // const options = await page.locator('#colors option');

   // await expect(options).toHaveCount(7);

    
// 2) check number of options in dropdown using ja array

   // const options = await page.$$('#colors option');

   // console.log("Number of options :", options.length);
     
    //   await expect (options.length).toBe(7);

// 3) check presence of value in the dropdown

  const content =  await page.locator('#colors').textContent();
  await expect(content.includes('Blue')).toBeTruthy();




    await page.waitForTimeout(3000);
});