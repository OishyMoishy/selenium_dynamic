# Selenium Dynamic Controls Automation

## Project Overview
This project automates two test scenarios on the Dynamic Controls page of The Internet website using Selenium WebDriver and JavaScript.

**Website:** https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used
- JavaScript
- Node.js
- Selenium WebDriver
- Google Chrome
- Node.js Test Runner

## Test Scenarios

### Test 1: Remove Checkbox
- Open the Dynamic Controls page.
- Click the Remove button.
- Wait until the message "It's gone!" appears.
- Verify that the checkbox is no longer present on the page.

### Test 2: Enable Text Field
- Open a fresh Dynamic Controls page.
- Verify that the text field is initially disabled.
- Click the Enable button.
- Wait until the text field becomes enabled.
- Enter a name into the text field.
- Verify the entered name and the message "It's enabled!".

## Test Execution

Run the tests using:

```bash
npm test
```

## Test Results

Both automated test cases passed successfully.

![Terminal Screenshot](screenshots/test-results.png)

## Author
Oishy
