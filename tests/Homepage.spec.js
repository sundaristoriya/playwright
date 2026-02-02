//const {test,expect}= require('@playwright/test')

//Another method using import keyword

import {test,expect} from '@playwright/test'
import { log } from 'console';

//test block

test('Homepage',async({page})=>{

    //to lanuch URL 

   await page.goto("https://demoblaze.com/");


   const PageTitle = page.title();
   console.log("Pagetitle is :", PageTitle);


   await expect(page).toHaveTitle("STORE");
   await expect(page).toHaveURL("https://demoblaze.com/");

   await page.close();

   ////div[@class='_2GaeWJ']

})
