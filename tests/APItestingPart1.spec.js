const {test, expect, request} = require('@playwright/test');
const loginPayload = {userEmail:"meghanajadav4@gmail.com",userPassword:"Kiran@23"}
const orderPayload = {orders:[{country:"Bhutan",productOrderedId:"6960eae1c941646b7a8b3ed3"},{country:"Bhutan",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let token;
let orderId;

test.beforeAll(async()=>
{
    const apiContext = await request.newContext({ ignoreHTTPSErrors: true });
    const response = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login" , 
    {
        data: loginPayload
    })

    await expect(response.ok()).toBeTruthy();
    const loginResponseJson = await response.json();
    token = loginResponseJson.token;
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
    await expect(orderResponse.ok()).toBeTruthy();
    const orderResponseJson = await orderResponse.json();
     orderId = orderResponseJson.orders[0];
     console.log(orderId);

});

test('login scenario with valid credentials' , async ({page})=>
{
    page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },token);

    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("[routerlink*=myorders]").click();
    await page.locator(".table").waitFor();
   // .table .ng-star-inserted [scope="row"]]
   const orderIdRow = await page.locator(".table .ng-star-inserted");
    const orderIdCount = await orderIdRow.count();
    // trim the order id 
    // const FinalOrderId = orderId.split("|")[1].trim();
    for (let i=0; i<orderIdCount; ++i)
    {
        const orderIdNum = await orderIdRow.locator("[scope='row']").nth(i).textContent();

        if( orderId.includes(orderIdNum))
        {
            await orderIdRow.locator(".btn-primary").nth(i).click();
            
            break;
        }
    }

    await page.locator(".email-container").waitFor();
    await page.pause(); 
    await expect(page.locator(".col-text")).toHaveText(orderId);
    
});
