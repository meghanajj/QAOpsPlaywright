class DashboardPage {

    constructor(page){
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*=cart]");
    }

    async searchAndAddProductToCart(productName){
            const titles = await this.productsText.allTextContents();
            console.log(titles);
            const count = await this.products.count();
        
            for(let i = 0; i < count; ++i)
                {
                    if (await this.products.nth(i).locator("b").textContent() === productName)
                    {
                       await this.products.nth(i).locator("text = Add To Cart").click();
                       break;
                    }
                }
        
            await this.cart.click();   
    }

    async getFirstProductName(){
        await this.products.last().waitFor();
        const firstproductName = await this.productsText.nth(1).textContent();
        console.log(firstproductName);
        return(firstproductName);
    }

    async goToCartPage(){
        await this.cart.click(); 
    }

}

module.exports = {DashboardPage};