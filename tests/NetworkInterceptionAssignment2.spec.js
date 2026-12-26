import { test, expect, request } from '@playwright/test';

const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';
const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api'; 
// Change these to match a registered account in your local sandbox
const GMAIL_USER = { email: 'meghanajadav4@gmail.com', password: 'Pass123$' };

const YAHOO_USER = { email: 'meghanajadav4@yahoo.com', password: 'Pass123$' };


async function loginWithAnyUser(page,user){
        await page.goto(`${BASE_URL}/login`);
        await page.getByPlaceholder('you@email.com').fill(user.email);
        await page.getByLabel('Password').fill(user.password);
        await page.locator('#login-btn').click();
        await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}


test("@API login as yahoo user vis API", async({page})=>
{
    const apiContext = await request.newContext({ignoreHTTPSErrors: true});
    const response = await apiContext.post(`${API_URL}/auth/login`,
        {
            data : YAHOO_USER 
        });
        console.log(response.status(), await response.text());
        await expect(response.ok()).toBeTruthy();
        // const loginResponse = response.json();
        // const token = loginResponse.token;
        // above two steps also be written as below
        const{ token } = await response.json();
    
    const eventResponse = await apiContext.get(`${API_URL}/events`,
        {
            headers : {authorization : `Bearer ${token}` },
        });
    await expect(eventResponse.ok()).toBeTruthy();
    const eventdata = await eventResponse.json();
    const eventId = await eventdata.data[0].id;

    const bookingPayload = {"customerName":"Meghana","customerEmail":"jadav@hmail.com","customerPhone":"9898989898","quantity":1,eventId};
    const bookingRes = await apiContext.post(`${API_URL}/bookings`,
        {
             headers: { authorization: `Bearer ${token}` }, 
            data : bookingPayload
        });

        await expect(bookingRes.ok()).toBeTruthy();
        const { data } = await bookingRes.json();
        const yahooEmailbookingId =  data.id;

        //login as gmail user
        await loginWithAnyUser(page,GMAIL_USER);
        await page.goto(`${BASE_URL}/bookings/${yahooEmailbookingId}`, {waitUntil: 'networkidle'});
        await page.pause();
        await expect(page.getByText('Access Denied')).toBeVisible();
        await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();
});