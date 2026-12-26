const { expect } = require("@playwright/test");
const { eventHubTest } = require("../utils/eventHubFixtures");


eventHubTest("login and create event", async({authenticatedPage,createEvent})=>
{
    await authenticatedPage.goto("https://eventhub.rahulshettyacademy.com/events");
    await expect(authenticatedPage.getByText(createEvent.eventTitle)).toBeVisible();
});