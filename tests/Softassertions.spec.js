//import { expect } from "allure-playwright"

const{test,expect} = require('@playwright/test')

test("Softassertions",async({page})=>{

         await page.goto("https://demoblaze.com/");

         //Hard assertion
        await expect(page).toHaveURL('https://demoblaze.com/');
        await expect(page).toHaveTitle('STORE');
        await expect(page.locator('a.navbar-brand')).toBeVisible();

        //SoftAssertion
        await expect.soft(page).toHaveURL('https://demoblaze.com/');
        await expect.soft(page).toHaveTitle('STORE');
        await expect.soft(page.locator('a.navbar-brand')).toBeVisible();


});