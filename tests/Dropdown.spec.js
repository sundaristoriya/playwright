const {test,expect} = require('@playwright/test')

test('Handle dropdown',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //multiple ways to select option from the dropdown

     //await page.locator('#country').selectOption({label: 'India'});  // lable :visible text
    // await page.locator('#country').selectOption('India');          //  visible text
    // await page.locator('#country').selectOption({value:'uk'});    //   Select by Value
    // await page.locator('#country').selectOption({index : 1});    //    Select by index
    //  await page.selectOption("#country",'India');               //     by Text

    //Assertions
    //1) check number of options in dropdown - approch -1
   // const options= await page.locator('#country option');
   // await expect(options).toHaveCount(10);

   //2)check number of options in dropdwon -approch-2
   // const options= await page.$$('#country option');
 // console.log("number of options", options.length); 
 // await expect(options.length).toBe(10);

 //3) check precense of value in the dropdwon - approch -1

    // const content = await page.locator('#country').textContent();
    // await expect (content.includes('India')).toBeTruthy();


//4) check precence of value in the dropdown - approch 2 - using looping

/*const options = await page.$$('#country option');
let status = false;

for(const option of options){

    //console.log(await option.textContent());

    let value = await option.textContent();

    if(value.includes('France')){

        status = true;
        break;
    }


}

await expect(status).toBeTruthy();*/

// select option from dropdwon using loop

const options = await page.$$('#country option');

for(const option of options)
    
    {

    let value = await option.textContent();

    if(value.includes('France'))
    {
        
        await page.selectOption('#country', value);
        break;
    }


}

 await page.waitForTimeout(5000);
    
    
   

});