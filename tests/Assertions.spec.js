const{test,expect} = require('@playwright/test')

test('assertiontest', async({page})=>{

        await page.goto('https://demo.nopcommerce.com/register');

    //1)page has url it will verify
      await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

      //2)to have title it will verify title of the page
      await expect(page).toHaveTitle('nopCommerce demo store. Register');

      //3)it will verify visible element
      const logoElement = await page.locator('.header-logo');
      await expect(logoElement).toBeVisible();

    //4)it will verify element enabled or not
    const searchstorebox = await page.locator('//input[@id="small-searchterms"]');
    await expect(searchstorebox).toBeEnabled();

    //5) it will verify radio/checkbox checked or not
    const maleradiobutton = await page.locator('//input[@id="gender-male"]')
    await maleradiobutton.click();
    await expect(maleradiobutton).toBeChecked();

    // it will verify check box
   const newslettercheckbox= await page.locator('//input[@id="NewsLetterSubscriptions_0__IsActive"]');
   await expect(newslettercheckbox).toBeChecked();

   //6) to verify particular element is there or not
  const regbutton= await page.locator('//button[@id="register-button"]');
  await expect(regbutton).toHaveAttribute('type','submit');

  //7) to verify Element matches text or not
   await expect(await page.locator('//div[@class="page-title"]//h1')).toHaveText('Register');

  //8) to verify element contains text or not
    await expect(await page.locator('//div[@class="page-title"]//h1')).toContainText('Reg');
  //9) to verify element has a value or not
  const emailinput = await page.locator('//input[@id="Email"]');
  await emailinput.fill('Sundrhistoriya007@gmail.com');
  await expect(emailinput).toHaveValue('Sundrhistoriya007@gmail.com');

  //10) to verify list of element has given length
  const options = await page.locator('');
  await expect(options).toHaveCount();


});