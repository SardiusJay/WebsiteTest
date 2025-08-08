require("dotenv").config();

const { chromium } = require("playwright");
const { expect } = require("@playwright/test");

const capabilities = {
    browserName: "Chrome", 
    browserVersion: "latest",
    "LT:Options": {
        platform: "Windows 10",
        build: "Playwright Lambdatest Build",
        name: "Playwright Lambdatest Test",
        user: process.env.LT_USERNAME,
        accessKey: process.env.LT_ACCESS_KEY,
        network: true,
        video: true,
        console: true,
    }
};

async function runTest() {
    try {
        const browser = await chromium.connect({
            wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
                JSON.stringify(capabilities)
            )}`,
        });
        
        const page = await browser.newPage();
        await page.goto("https://ecommerce-playground.lambdatest.io/");

        // Test steps
        await expect(page).toHaveTitle(/Your Store/);
        await page.getByPlaceholder("Search For Products").first().click();
        await page.getByPlaceholder("Search For Products").first().fill("Phone");
        await page.getByRole("button", { name: "SEARCH" }).click();
        await page.locator(".product-thumb").nth(2).click();
        await page.getByRole("button", { name: "BUY NOW" }).click();

        console.log("Test completed successfully!");
        
    } catch (error) {
        console.error("Test failed:", error);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

runTest();