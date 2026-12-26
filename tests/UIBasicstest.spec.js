const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');


test('Browser context playwright test', async ({browser})=>
{
    //chrome plugin
   const context = await browser.newContext();
   const page = await context.newPage();
   const userName = page.locator('#username');
   const signIn =  page.locator('#signInBtn');
   const cardTitles = page.locator(".card-body a");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title()); 
   //css and xpath
   await userName.fill("Meghana");
   await page.locator("[type='password']").fill("Learning@830$3mK2");
   await signIn.click();
   console.log(await page.locator("[style*= 'block']").textContent());
   await expect(page.locator("[style*= 'block']")).toContainText('Incorrect') 
   await userName.fill("");
   await userName.fill("rahulshettyacademy"); 
   await signIn.click(); 
   console.log(await cardTitles.first().textContent());
   console.log(await cardTitles.nth(1).textContent());
   console.log(await cardTitles.last().textContent());

   // grab all titles
   const allTitles= console.log(await cardTitles.allTextContents());
});

test('page playwright test',async({page})=>
{
    const userName = page.locator('#username');
    const signIn =  page.locator('#signInBtn');
    const cardTitles = page.locator(".card-body a");
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*= 'document']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await userName.fill("rahulshettyacademy");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    // await dropdown.click();
    await dropdown.selectOption("consult");
    // await page.locator(".radiotextsty").nth(0).click();    
    await page.locator(".radiotextsty").last().click();  
    await page.locator('#okayBtn').click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator('#terms').click();
     expect(await page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
     expect(await page.locator('#terms').isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");
    // await page.pause(); 

    // get title assertion
    // console.log(await page.title());
    // await expect(page).toHaveTitle('Google');

});

test ('child window handling', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    // const userName = page.locator('#username');
    const documentLink = page.locator("[href*= 'document']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    const [newPage]= await Promise.all(
        [
            context.waitForEvent('page'),
            documentLink.click(),
        ]
    )

    const text = await newPage.locator(".red").textContent();
    console.log(text); 
    const arrayText = await text.split("@")
    console.log(arrayText);
    const domain = arrayText[1].split(" ")[0]
    // console.log(domain);
    await page.locator('#username').fill(domain);
    console.log(await page.locator('#username').inputValue());

});

