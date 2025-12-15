const {test, expect} = require ('@playwright/test')

test ('Launch application', async({page}) => {
 await page.goto('http://parabank.parasoft.com/parabank/index.htm');
 await expect(page).toHaveTitle('ParaBank | Welcome | Online Banking');
 await page.click("xpath=//a[text()='About Us']")
 

})