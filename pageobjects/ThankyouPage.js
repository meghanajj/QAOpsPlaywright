class ThankyouPage{
    constructor(page){
        this.page = page;
        this.thankyouPageELements = page.locator(".content-wrap");
        this.thankyouText = page.locator(".hero-primary");
        this.orderId = page.locator(" .em-spacer-1 .ng-star-inserted");
        this.myOrder = page.locator(".em-spacer-1 [routerlink*=myorders]");
    }

    async fetchOrderId(orderId){
        const rawId = await this.orderId.textContent();
        return rawId.split("|")[1].trim();
    }

    async navigateToMyorders(){
        await this.myOrder.click();
    }

}
module.exports = {ThankyouPage};