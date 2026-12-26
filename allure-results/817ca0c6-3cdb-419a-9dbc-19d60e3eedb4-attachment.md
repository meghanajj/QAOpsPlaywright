# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: NetworkInterceptionAssignment2.spec.js >> @API login as yahoo user vis API
- Location: tests/NetworkInterceptionAssignment2.spec.js:20:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByText('Access Denied')
Expected: visible
Received: undefined

```

# Test source

```ts
  1  | import { test, expect, request } from '@playwright/test';
  2  | 
  3  | const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';
  4  | const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api'; 
  5  | // Change these to match a registered account in your local sandbox
  6  | const GMAIL_USER = { email: 'meghanajadav4@gmail.com', password: 'Pass123$' };
  7  | 
  8  | const YAHOO_USER = { email: 'meghanajadav4@yahoo.com', password: 'Pass123$' };
  9  | 
  10 | 
  11 | async function loginWithAnyUser(page,user){
  12 |         await page.goto(`${BASE_URL}/login`);
  13 |         await page.getByPlaceholder('you@email.com').fill(user.email);
  14 |         await page.getByLabel('Password').fill(user.password);
  15 |         await page.locator('#login-btn').click();
  16 |         await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
  17 | }
  18 | 
  19 | 
  20 | test("@API login as yahoo user vis API", async({page})=>
  21 | {
  22 |     const apiContext = await request.newContext({ignoreHTTPSErrors: true});
  23 |     const response = await apiContext.post(`${API_URL}/auth/login`,
  24 |         {
  25 |             data : YAHOO_USER 
  26 |         });
  27 |         console.log(response.status(), await response.text());
  28 |         await expect(response.ok()).toBeTruthy();
  29 |         // const loginResponse = response.json();
  30 |         // const token = loginResponse.token;
  31 |         // above two steps also be written as below
  32 |         const{ token } = await response.json();
  33 |     
  34 |     const eventResponse = await apiContext.get(`${API_URL}/events`,
  35 |         {
  36 |             headers : {authorization : `Bearer ${token}` },
  37 |         });
  38 |     await expect(eventResponse.ok()).toBeTruthy();
  39 |     const eventdata = await eventResponse.json();
  40 |     const eventId = await eventdata.data[0].id;
  41 | 
  42 |     const bookingPayload = {"customerName":"Meghana","customerEmail":"jadav@hmail.com","customerPhone":"9898989898","quantity":1,eventId};
  43 |     const bookingRes = await apiContext.post(`${API_URL}/bookings`,
  44 |         {
  45 |              headers: { authorization: `Bearer ${token}` }, 
  46 |             data : bookingPayload
  47 |         });
  48 | 
  49 |         await expect(bookingRes.ok()).toBeTruthy();
  50 |         const { data } = await bookingRes.json();
  51 |         const yahooEmailbookingId =  data.id;
  52 | 
  53 |         //login as gmail user
  54 |         await loginWithAnyUser(page,GMAIL_USER);
  55 |         await page.goto(`${BASE_URL}/bookings/${yahooEmailbookingId}`, {waitUntil: 'networkidle'});
  56 |         await page.pause();
> 57 |         await expect(page.getByText('Access Denied')).toBeVisible();
     |                                                       ^ Error: expect(locator).toBeVisible() failed
  58 |         await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();
  59 | });
```