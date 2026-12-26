const base = require('@playwright/test');

const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';
const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api'; 
// Change these to match a registered account in your local sandbox
const user = { email: 'meghanajadav4@gmail.com', password: 'Pass123$' };
const createEventPayload = {title: `Carnatic Music Sangam ${Date.now()}`, description: "Music concert", category: "Concert", venue: "palace mahal", city: "Mysore",eventDate:"2026-12-23T22:00:00.000Z",price:1000,totalSeats:350};

exports.eventHubTest = base.test.extend(
{
    authenticatedPage: async({browser},use)=>
    {
        const context = await browser.newContext({ ignoreHTTPSErrors: true });
        const page = await context.newPage();
        await page.goto(`${BASE_URL}/login`);
        await page.getByPlaceholder('you@email.com').fill(user.email);
        await page.getByLabel('Password').fill(user.password);
        await page.locator('#login-btn').click();
        await base.expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
        await use(page);
        await context.close();
    },

    createEvent: async({},use)=>
    {
        const apiContext = await base.request.newContext({ignoreHTTPSErrors: true});
        const response = await apiContext.post(`${API_URL}/auth/login`,
            {
                data : user
            });
        const{ token } = await response.json();
        
        const createEventResponse = await apiContext.post(`${API_URL}/events`,
        {
            headers : {authorization : `Bearer ${token}`,'content-type': 'application/json' },
            data : createEventPayload
        });

        const eventData = await createEventResponse.json();
        const eventTitle =  eventData.data.title;
        const eventCity = eventData.data.city;

        await use({eventTitle,eventCity});
        await apiContext.dispose();
    }

});