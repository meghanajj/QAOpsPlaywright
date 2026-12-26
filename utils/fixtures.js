const base = require('@playwright/test');

const loginPayload = {userEmail:"meghanajadav4@gmail.com",userPassword:"Kiran@23"}
const orderPayload = {orders:[{country:"Bhutan",productOrderedId:"6960eae1c941646b7a8b3ed3"},{country:"Bhutan",productOrderedId:"6960eac0c941646b7a8b3e68"}]}

exports.customtest = base.test.extend(
{

    authenticatedPage: async({browser},use)=>
    {
        const context = await browser.newContext({ ignoreHTTPSErrors: true });
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator('#userEmail').fill("meghanajadav4@gmail.com");
        await page.locator('#userPassword').fill("Kiran@23");
        await page.locator('#login').click();
        await page.waitForLoadState('networkidle');
        await use(page);
        //tear down , anything after use will be executed after the entire test
        await context.close();

    },
    createOrder: async({},use)=>
    {
         const apiContext = await base.request.newContext({ ignoreHTTPSErrors: true });
            const response = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login" , 
            {
                data: loginPayload
            })
        
            const loginResponseJson = await response.json();
            const token = loginResponseJson.token;
            console.log(token);
        
            const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: orderPayload,
                    headers:
                     {
                        'authorization' : token,
                        'content-type': 'application/json'
                     },
                }
            )
            const orderResponseJson = await orderResponse.json();
            const orderId = orderResponseJson.orders[1];
            console.log(orderId);
            await use({token,orderId});
            //tear down
            await apiContext.dispose();
    },
    testDataForOrder: {
        userEmail:'meghanajadav4@gmail.com',
        userPassword:'Kiran@23',
        productName: 'ZARA COAT 3'
    }

}

)