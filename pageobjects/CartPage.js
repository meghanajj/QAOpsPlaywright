class CartPage
{
    constructor(page){
        this.page = page;
        this.cartPageElements = page.locator("div li");
        this.checkOutButton = page.locator("text= Checkout");
    }

    async waitForCartPageToLoad(){
        await this.cartPageElements.first().waitFor();
    }

    getProductName(productName){
        return this.page.locator("h3", { hasText: productName });

    }

    async navigateToPaymentPage(){
        await this.checkOutButton.click();
    }
}

module.exports = {CartPage};