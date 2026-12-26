const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testData:{
            username: "meg@gmail.com",
            password: "Iamking@000",
            date: "02",
            month: "11",
            cvv: "123",
            name: "Queen",
            country: "ger",
            countryName: "Germany"
        }
        
    }
);