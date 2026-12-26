const {test, expect} = require('@playwright/test');
let webContext;

test.beforeAll( async({browser})=> {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const email = "anshika@gmail.com";
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill("Iamking@000");
    await page.locator('#login').click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());

    //once page is all loaded , store the json info from that context in a json file
    await context.storageState({path : 'state.json'});
    webContext = await browser.newContext({storageState : 'state.json'});

});

test('login scenario with valid credentials' , async ()=>
{
    
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    
    //fetch this "ZARA COAT 3" and add to cart
    const product = page.locator(".card-body");
    const productName = await page.locator('.card-body b').nth(1).textContent();
    console.log(productName);
    const count = await product.count();

    for(let i = 0; i < count; ++i)
        {
            if (await product.nth(i).locator("b").textContent() === productName)
            {
               await product.nth(i).locator("text = Add To Cart").click();
               break;
            }
        }
    });
