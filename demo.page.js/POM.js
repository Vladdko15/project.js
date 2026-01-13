const { By } = require("selenium-webdriver");

class TestWeb {
    constructor(driver) {
        this.driver = driver;

        this.usernameField = By.id("Input_Username");
        this.emailField = By.id("Input_Email");
        this.passwordField = By.id("Input_Password");
        this.confirmField = By.id("Input_ConfirmPassword");
        this.firstName = By.id("Input_FirstName");
        this.secondName = By.id("Input_LastName");
        this.registerButton = By.css("[type='submit']");
    }

    async userN(name) {
        let firstField = await this.driver.findElement(this.usernameField);
        await firstField.sendKeys(name);
    }

    async emailF(email) {
        let secondField = await this.driver.findElement(this.emailField);
        await secondField.sendKeys(email);
    }

    async passF(password) {
        let thirdField = await this.driver.findElement(this.passwordField);
        await thirdField.sendKeys(password);
    }

    async conP(confirmPassword) {
        let fourthField = await this.driver.findElement(this.confirmField);
        await fourthField.sendKeys(confirmPassword);
    }

    async firstN(firstname) {
        let fifthField = await this.driver.findElement(this.firstName);
        await fifthField.sendKeys(firstname);
    }

    async secondN(secondName) {
        let sixthField = await this.driver.findElement(this.secondName);
        await sixthField.sendKeys(secondName);
    }

    async registerB() {
        let button = await this.driver.findElement(this.registerButton);
        await button.click();
    }
}

module.exports = TestWeb;