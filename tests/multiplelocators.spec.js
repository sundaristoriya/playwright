const {test, expect} = require('@playwright/test')

test('Multiplelocator', async({page})=>{

        await page.goto('https://demoblaze.com/');

      // const links=  await page.$$('//a');

    //    for( const link of links){

    //     const linktxt = await link.textContent();
    //     console.log(linktxt);

    //    }

    //await page.waitForSelector("//div[@id='tbodyid']//div//h4/a");
    await page.waitForSelector("//div[@id='tbodyid']//div//h5");

   // const products = await page.$$("//div[@id='tbodyid']//div//h4/a");
   // const productcost = await page.$$("//div[@id='tbodyid']//div//h5");
      const productcost1 = await page.locator("//div[@id='tbodyid']//div//h5").all();
    for(const product of productcost1){

        const producttxt = await product.textContent();
        console.log(producttxt);
    }



    

});