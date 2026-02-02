const {test,expect} = require ('@playwright/test')

test('auto suggest dropdown', async({page})=>{

//     await page.goto('https://www.redbus.in/');

//     await page.locator('#srcinput').fill('chennai');

//     await page.waitForTimeout(3000);

//    await page.waitForSelector("srcinput");


  await page.goto('https://www.redbus.in/');
  await page.locator('div').filter({ hasText: /^From$/ }).nth(1).click();
  await page.getByRole('textbox', { name: 'From' }).fill('chennai');
  await page.getByText('Chennai', { exact: true }).nth(3).click();
  await page.getByRole('heading', { name: 'Bangalore' }).click();
  await page.locator('div').filter({ hasText: /^To$/ }).first().click();
  await page.locator('div').filter({ hasText: /^From$/ }).nth(1).click();

  await page.waitForTimeout(2000);

});