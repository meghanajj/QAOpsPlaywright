
const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./DashboardPage');
const { CartPage } = require('./CartPage');
const { PaymentPage } = require('./PaymentPage');
const { ThankyouPage } = require('./ThankyouPage');
const { MyordersPage } = require('./MyOrdersPage');
const { OrdersummaryPage } = require('./OrdersummaryPage');

class POManager{
    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.paymentPage = new PaymentPage(this.page);
        this.thankyouPage = new ThankyouPage(this.page);
        this.myordersPage = new MyOrdersPage(this.page);
        this.ordersummaryPage = new OrdersummaryPage(this.page)
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getPaymentPage(){
        return this.paymentPage;
    }

    getThankyouPage(){
        return this.thankyouPage;
    }

    getMyordersPage(){
        return this.myordersPage;
    }

    getOrdersummaryPage(){
        return this.ordersummaryPage;
    }

}
module.exports= {POManager}
