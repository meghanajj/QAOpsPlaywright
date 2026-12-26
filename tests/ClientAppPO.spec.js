const {test, expect} = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const { customtest } = require('../utils/test-base');

const dataset = JSON.parse(JSON.stringify(require("../utils/ClientAppTestData.json")));

for(const data of dataset){

    test(`login scenario with ${data.username}` , async ({page})=>
{   
    // const username = "anshika@gmail.com";
    // const password = "Iamking@000";
    // const date = "01";
    // const month = "10";
    // const cvv = "989";
    // const name = "King";
    // const country = "ind";
    // const countryName = "India";

    const pOManager = new POManager(page);

    const loginPage = pOManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username,data.password);

    const dashboardPage = pOManager.getDashboardPage();  
    const productName = await dashboardPage.getFirstProductName();
    await dashboardPage.searchAndAddProductToCart(productName);
    await dashboardPage.goToCartPage();

    const cartPage = pOManager.getCartPage();
    await cartPage.waitForCartPageToLoad();
    const bool = await (cartPage.getProductName(productName)).isVisible();
    expect(bool).toBeTruthy();
    await cartPage.navigateToPaymentPage();

    const paymentPage = pOManager.getPaymentPage();
    await paymentPage.waitForPaymentPageToLoad();
    await paymentPage.fillInPersonalAndShippingInformation(data.date,data.month,data.cvv,data.name,data.country,data.countryName);
    await expect(paymentPage.userNameLabel).toHaveText(data.username);
    await paymentPage.navigateToThankYouPage();

    const thankyouPage = pOManager.getThankyouPage();
    await thankyouPage.thankyouPageELements.waitFor();
    await expect(thankyouPage.thankyouText).toHaveText(" Thankyou for the order. ");
    const orderId = await thankyouPage.fetchOrderId();
    await thankyouPage.navigateToMyorders();

    const myordersPage = pOManager.getMyordersPage();
    await myordersPage.orderTable.waitFor();
    await myordersPage.viewOrderDetailsIfPresent(orderId);

    const ordersummaryPage = pOManager.getOrdersummaryPage();
    await ordersummaryPage.waitForOrderSummaryPageToLoad();
    await expect(ordersummaryPage.orderIdNumber).toContainText(orderId);

});

}

customtest("login to order summary full steps" , async ({page,testData})=>
{   
    // const username = "anshika@gmail.com";
    // const password = "Iamking@000";
    // const date = "01";
    // const month = "10";
    // const cvv = "989";
    // const name = "King";
    // const country = "ind";
    // const countryName = "India";

    const pOManager = new POManager(page);

    const loginPage = pOManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testData.username,testData.password);

    const dashboardPage = pOManager.getDashboardPage();  
    const productName = await dashboardPage.getFirstProductName();
    await dashboardPage.searchAndAddProductToCart(productName);
    await dashboardPage.goToCartPage();

    const cartPage = pOManager.getCartPage();
    await cartPage.waitForCartPageToLoad();
    const bool = await (cartPage.getProductName(productName)).isVisible();
    expect(bool).toBeTruthy();
    await cartPage.navigateToPaymentPage();

    const paymentPage = pOManager.getPaymentPage();
    await paymentPage.waitForPaymentPageToLoad();
    await paymentPage.fillInPersonalAndShippingInformation(testData.date,testData.month,testData.cvv,testData.name,testData.country,testData.countryName);
    await expect(paymentPage.userNameLabel).toHaveText(testData.username);
    await paymentPage.navigateToThankYouPage();

    const thankyouPage = pOManager.getThankyouPage();
    await thankyouPage.thankyouPageELements.waitFor();
    await expect(thankyouPage.thankyouText).toHaveText(" Thankyou for the order. ");
    const orderId = await thankyouPage.fetchOrderId();
    await thankyouPage.navigateToMyorders();

    const myordersPage = pOManager.getMyordersPage();
    await myordersPage.orderTable.waitFor();
    await myordersPage.viewOrderDetailsIfPresent(orderId);

    const ordersummaryPage = pOManager.getOrdersummaryPage();
    await ordersummaryPage.waitForOrderSummaryPageToLoad();
    await expect(ordersummaryPage.orderIdNumber).toContainText(orderId);

});
