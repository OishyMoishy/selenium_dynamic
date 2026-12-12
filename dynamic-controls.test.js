
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Builder, Browser, By, until } from 'selenium-webdriver';

const URL = 'https://the-internet.herokuapp.com/dynamic_controls';



test('Remove checkbox successfully', async () => {
    const driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {
        
        await driver.get(URL);

        
        const checkbox = By.id('checkbox');
        const removeButton = By.xpath("//button[text()='Remove']");

        await driver.wait(until.elementLocated(checkbox), 10000);

        
        await driver.findElement(removeButton).click();

        
        // Wait until the message element appears
await driver.wait(
    until.elementLocated(By.id('message')),
    10000
);

// Wait until the message says It's gone!
await driver.wait(async () => {
    const message = await driver.findElement(By.id('message')).getText();
    return message === "It's gone!";
}, 10000);

        await driver.wait(async () => {
            const elements = await driver.findElements(checkbox);
            return elements.length === 0;
        }, 10000);

        const elements = await driver.findElements(checkbox);

        assert.equal(elements.length, 0);

        console.log('Test 1 Passed: Checkbox removed successfully');

    } finally {
        await driver.quit();
    }
});



test('Enable text field and enter name', async () => {
    const driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {
        await driver.get(URL);

        const textField = By.css('input[type="text"]');
        const enableButton = By.xpath("//button[text()='Enable']");

        await driver.wait(until.elementLocated(textField), 10000);

        const input = await driver.findElement(textField);

        assert.equal(await input.isEnabled(), false);

        console.log('Verified: Text field is initially disabled');

        await driver.findElement(enableButton).click();

        await driver.wait(
            until.elementIsEnabled(input),
            10000
        );

        const myName = 'Oishy';

        await input.sendKeys(myName);

        const enteredValue = await input.getAttribute('value');

        assert.equal(enteredValue, myName);

        await driver.wait(async () => {
            const message = await driver.findElement(By.id('message')).getText();
            return message === "It's enabled!";
        }, 10000);

        const message = await driver.findElement(By.id('message')).getText();

        assert.equal(message, "It's enabled!");

        console.log('Test 2 Passed: Text field enabled and name entered successfully');
    await driver.wait(
    until.elementLocated(By.id('message')),
    10000
);

    } finally {
        await driver.quit();
    }
});
