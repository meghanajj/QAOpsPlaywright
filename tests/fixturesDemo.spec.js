const {test, expect, request} = require('@playwright/test');
const { customtest } = require('../utils/fixtures');


customtest("fixtures Demo",async({authenticatedPage, createOrder,testDataForOrder})=>
{
    authenticatedPage.goto("https://rahulshettyacademy.com/client");
        await authenticatedPage.locator("[routerlink*=myorders]").click();
        await authenticatedPage.locator(".table").waitFor();
        await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
        console.log(testDataForOrder.productName);
    });