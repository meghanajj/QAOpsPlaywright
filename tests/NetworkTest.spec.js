
const { expect } = require("@playwright/test");
const { customtest } = require("../utils/fixtures");
const fakePayload = {data: [], message: "No Orders" };


customtest("@API Network response interception", async({authenticatedPage})=>
{
   
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
async route=>
    {
        const response = await route.fetch();
        await route.fulfill({response , json: fakePayload});
    }
);
     await authenticatedPage.locator("[routerlink*=myorders]").click();
     await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
     await expect(authenticatedPage.locator(".mt-4")).toBeVisible();

});