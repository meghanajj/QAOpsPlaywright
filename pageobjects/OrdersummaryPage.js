class OrdersummaryPage{
    constructor(page){
        this.page = this.page;
        this.orderSummaryContainer = page.locator(".email-container");
        this.orderIdNumber = page.locator(".col-text");
    }

    async waitForOrderSummaryPageToLoad(){
        await this.orderSummaryContainer.waitFor();
    }

}
module.exports = {OrdersummaryPage};