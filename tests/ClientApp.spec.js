const {test, expect} = require('@playwright/test');

test('login scenario with valid credentials' , async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client");
    const email = "anshika@gmail.com";
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill("Iamking@000");
    await page.locator('#login').click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());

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

    await page.locator("[routerlink*=cart]").click();    
    await page.locator("div li").first().waitFor();
    const bool = await expect(page.locator("h3", { hasText: productName }).isVisible());
    expect(bool).toBeTruthy();

    await page.locator("text= Checkout").click();
    await page.locator(".payment").waitFor();
    const expiryDate = await page.locator(".field" , {hasText: 'Expiry Date '}).locator("select");
    const month = await expiryDate.first().selectOption("05");
    const year = await expiryDate.nth(1).selectOption("28");  
    await page.locator(".field" , {hasText: 'CVV Code '}).locator("input").fill("123");  
    await page.locator(".field" , {hasText: 'Name on Card '}).locator("input").fill("ABC"); 
    await page.locator("[placeholder*='Select']").pressSequentially("ind", {delay: 150});
    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    const dropdownCount = await dropdown.locator("button").count();

    for (let i=0; i<dropdownCount; ++i)
    {
        const dropDownText = await dropdown.locator("button").nth(i).textContent();

        if(dropDownText === " India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }


    await expect( page.locator(".user__name").locator("label")).toHaveText(email);
    await page.locator(".btnn", {hasText: 'Place Order '}).click();
    await page.locator(".content-wrap").waitFor();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(" .em-spacer-1 .ng-star-inserted").textContent();
    await console.log(orderId);

    await page.locator(".em-spacer-1 [routerlink*=myorders]").click();
    await page.locator(".table").waitFor();
   // .table .ng-star-inserted [scope="row"]]
   const orderIdRow = await page.locator(".table .ng-star-inserted");
    const orderIdCount = await orderIdRow.count();
    // trim the order id 
    const FinalOrderId = orderId.split("|")[1].trim();
    for (let i=0; i<orderIdCount; ++i)
    {
        const orderIdNum = await orderIdRow.locator("[scope='row']").nth(i).textContent();

        if(orderIdNum === FinalOrderId)
        {
            await orderIdRow.locator(".btn-primary").nth(i).click();
            
            break;
        }
    }

    await page.locator(".email-container").waitFor();
    await expect(page.locator(".col-text")).toHaveText(FinalOrderId);
    // await page.pause(); 
});