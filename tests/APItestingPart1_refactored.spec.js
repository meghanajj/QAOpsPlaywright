const {test, expect, request} = require('@playwright/test');
const { customtest } = require('../utils/fixtures');

customtest('refactored API order details' , async ({page,createOrder})=>
{
    page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },createOrder.token);

    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("[routerlink*=myorders]").click();
    await page.locator(".table").waitFor();
    const orderIdRow = await page.locator(".table .ng-star-inserted");
    const orderIdCount = await orderIdRow.count();
    await page.locator("tbody tr").filter({hasText: createOrder.orderId}).getByRole("button",{name: "view"}).click();
    await page.locator(".email-container").waitFor();
    await page.pause(); 
    await expect(page.locator(".col-text")).toHaveText(createOrder.orderId);
    
});
