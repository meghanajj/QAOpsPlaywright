class PaymentPage {
    constructor(page){
        this.page = page;
        this.paymentPageElements = page.locator(".payment");
        this.expiryDate = page.locator(".field" , {hasText: 'Expiry Date '}).locator("select");
        this.cvv = page.locator(".field" , {hasText: 'CVV Code '}).locator("input");
        this.name = page.locator(".field" , {hasText: 'Name on Card '}).locator("input");
        this.country = page.locator("[placeholder*='Select']");
        this.countryDropdown = page.locator(".ta-results button");
        this.userNameLabel = page.locator(".user__name label");
        this.placeOrderButton = page.locator(".btnn", {hasText: 'Place Order '});
    }

    async waitForPaymentPageToLoad(){
        await this.paymentPageElements.last().waitFor();
    }

    async fillInPersonalAndShippingInformation(date,month,cvv,name,country,countryName){
        await this.expiryDate.first().selectOption(date);
        await this.expiryDate.nth(1).selectOption(month);
        await this.cvv.fill(cvv);
        await this.name.fill(name);
        await this.country.pressSequentially(country, {delay: 150});
        await this.countryDropdown.last().waitFor();
        const countryDropdownCount = await this.countryDropdown.count();
        for (let i=0; i<countryDropdownCount; ++i)
        {
            const dropDownText = await this.countryDropdown.nth(i).textContent();
    
            if(dropDownText.trim() === countryName)
            {
                await this.countryDropdown.nth(i).click();
                break;
            }
        }
        
    }

    async navigateToThankYouPage(){
        await this.placeOrderButton.click();
    }

}
module.exports = {PaymentPage};