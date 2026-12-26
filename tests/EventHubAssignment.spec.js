const { test, expect } = require("@playwright/test");

test ("register acc" , async({page})=>
{

    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    
    await page.locator("[href*=register]").click();
    await page.locator(".w-full").last().waitFor();
    const email = "meghanaj2344@gmail.com" ;
    const passsword = "Pass123$" ;

    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByPlaceholder("Min 8 chars, uppercase, number & symbol").fill(passsword);
    await page.getByPlaceholder("Repeat your password").fill(passsword);
    await page.getByRole("button" , {name: "Create Account"}).click();
    await page.locator(".max-w-7xl").last().waitFor();
    await expect(page.locator("#user-email-display")).toContainText(email);

});

test ("login and create event" , async ({page})=>
{

    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    const email = "meghanajadav4@gmail.com" ;
    const passsword = "Pass123$" ;
    const adminDropdown = page.getByRole("button", {name: "Admin"});
    const cards = page.locator("#event-card");
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByPlaceholder("••••••").fill(passsword);
    await page.getByRole("button", {name: 'Sign In'}).click();
    await page.locator(".max-w-7xl").last().waitFor();
    await expect(page.locator("#user-email-display")).toContainText(email);
    await adminDropdown.click();
    await page.getByRole("link",{name: "Manage events"}).first().click();
    await page.locator(".max-w-7xl").last().waitFor();
    const title = "Comicstan" + Date.now() ;
    await page.getByPlaceholder("Event title").fill(title);
    await page.getByPlaceholder("Describe the event…").fill("Impromtu");
    await page.locator("#category").selectOption("Workshop");
    await page.getByLabel("city").fill("Bengaluru");
    await page.getByLabel("venue").fill("Forum mall");
    await page.getByLabel("event date & time").fill('2026-12-26T16:00');
    // await page.keyboard.type("26112026");
    // await page.keyboard.press("ArrowRight");
    // await page.keyboard.type("0400PM");
    await page.getByLabel("price ($)").fill("25");
    await page.getByLabel("total seats").fill("250");
    await page.getByRole("button",{name: "+ Add Event"}).click();
    await expect(page.getByText("Event created!")).toBeVisible();

    //now complte booking the event
// event-card.  Search events, venues…
    await page.getByRole("link",{name: 'Events', exact: true}).click();
    await page.locator("#event-card").last().waitFor();
    await page.getByPlaceholder("Search events, venues…").fill(title);
    await expect(page.getByRole("heading",{name: title , exact: true} )).toBeVisible();
    //fetch seat number of particular card wrt title
    const card = cards.filter({ hasText: title });
    const seat = await card.getByText("seats available").textContent();
    const seat_count =  parseInt(seat.match(/\d+/)[0]);
   // await expect(seat_count).toBe(250);
    await expect(seat_count).toBe(250);
    await card.locator("#book-now-btn").click();
    await page.locator("#confirm-booking").waitFor();
    await page.getByLabel("Full Name").fill("Meghana");
    await page.getByLabel("Email").fill("jadav30@gmail.com");
    await page.getByLabel("Phone Number").fill("9880628909");
    await page.locator("#confirm-booking").click();

// now after booking seat count should be reduced by 1
 await page.getByRole("button",{name: 'event'}).click();
    await page.locator("#event-card").last().waitFor();
    await page.getByPlaceholder("Search events, venues…").fill(title);
    await expect(page.getByRole("heading",{name: title , exact: true})).toBeVisible();
    //fetch seat number
    await card.waitFor();
    const new_seat = await card.getByText("seats available").textContent();
    const new_seat_count =  parseInt(new_seat.match(/\d+/)[0]);
    await expect(new_seat_count).toBeLessThan(seat_count);
    

});