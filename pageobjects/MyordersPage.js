class MyordersPage{
    constructor(page){
        this.page = page;
        this.orderTable = page.locator("div .table");
        this.orderIdRow = page.locator("tbody tr");
    }

    async viewOrderDetailsIfPresent(orderId){
        const count = await this.orderIdRow.count();
        for (let i=0; i<count; ++i)
        {
            const orderIdNumber = await this.orderIdRow.locator("[scope='row']").nth(i).textContent();
            if(orderIdNumber === orderId)
            {
                await this.orderIdRow.locator(".btn-primary").nth(i).click();
                break;
            }
        }

    }

}
module.exports = {MyordersPage}