const { test, expect } = require("@playwright/test");
test.describe.configure({mode: 'parallel'});
test ("popUp Validation",async({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/practice");
    await page.goto("https://www.google.com");
    await page.goBack();
    await page.goForward();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#confirmbtn").click();
    await page.on('dialog', dialog => dialog.accept());

    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const text = await framePage.locator(".text h2").textContent();
    console.log(text.split(" ")[1]);


});

test("screenshot", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path: "elementScreenshot.png"});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();
});

test("Visual testing", async({page})=>
{
    await page.goto("https://api.eventhub.rahulshettyacademy.com/api/docs/");
    // await page.waitForLoadState('networkidle');
    expect(await page.screenshot()).toMatchSnapshot('landingPage.png');
});