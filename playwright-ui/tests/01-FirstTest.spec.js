const {test, expect} = require('@playwright/test')

test ('open Google and verify title', async ({page}) => {
    // test codes will go here
    await page.goto('https://www.google.com');

    const pageTitle = await page.title();
    console.log("Page title is: ", pageTitle);

    const pageUrl = page.url();
    console.log("Page URL is: " , pageUrl);

    await expect(page).toHaveTitle(/Google/);
})