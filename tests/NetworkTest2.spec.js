const { expect } = require("@playwright/test");
const { customtest } = require("../utils/fixtures");


customtest("@API scurity testing by intercepting the network", async({authenticatedPage})=>
{
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    async route=>
    {
        await route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b24d547e8731b3270e244cd"});
    });

    await authenticatedPage.locator("[routerlink*=myorders]").click();
    await authenticatedPage.locator("button:has-text('view')").first().click();
    await expect(authenticatedPage.getByText("you are not authorize to view this order")).toBeVisible();

});