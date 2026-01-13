const { Builder } = require("selenium-webdriver");
const TestWeb = require("../demo.page.js/POM");

async function autoMation() {
    
    let driver = await new Builder().forBrowser("chrome").build();
    await driver.get("http://softuni-qa-loadbalancer-2137572849.eu-north-1.elb.amazonaws.com:81/Identity/Account/Register");

    const testWeb = new TestWeb(driver);

    await testWeb.userN("Vladdko1234567");
    await testWeb.emailF("vladko123@abv.bg");
    await testWeb.passF("Vladi123456");
    await testWeb.conP("Vladi123456");
    await testWeb.firstN("Vladko");
    await testWeb.secondN("Dimitrov");
    await testWeb.registerB();
    await driver.sleep(10000);
    await driver.quit();
}

autoMation();