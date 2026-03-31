import { test, expect } from "@playwright/test";

//import { test } from '@playwright/test';

test('force open browser', async ({ page }) => {
  await page.goto('https://google.com');
  await page.waitForTimeout(5000);
});

test("Checkout workflow – add lowest price item to cart and complete purchase", async ({ page }) => {
//Navigate to website
  await page.goto("https://www.saucedemo.com");
  await page.waitForTimeout(5000);

//Login
   await page.fill("#user-name", "standard_user");
   await page.fill("#password", "secret_sauce");
   await page.waitForTimeout(5000);
   await page.click("#login-button");

//Screenshot code for Product page waiting for the page to laod then screenshot.
  await page.goto('https://www.saucedemo.com/inventory.html');

  try {
    await expect(page.locator('.title')).toHaveText('Products');
  } catch (error) {
    await page.screenshot({
      path: 'C:/Users/KATLEGO/Pictures/Screenshots/failure.png'
    });
    throw error;
  }
// Collect all inventory prices
const priceElements = page.locator(".inventory_item_price");
const count = await priceElements.count();
let lowestPrice = Infinity;
let indexOfLowest = 0

for (let i = 0; i < count; i++) {
  const priceText = await priceElements.nth(i).innerText();
  const priceValue = parseFloat(priceText.replace("$", ""));
 
  if (priceValue < lowestPrice) {
    lowestPrice = priceValue;
    indexOfLowest = i;
  }
}
 
//Add the lowest item to cart
    const addToCartButtons = page.locator("button.btn_inventory");
     await addToCartButtons.nth(indexOfLowest).click();

//Go to cart
   await page.click(".shopping_cart_link");
  await page.waitForTimeout(5000);
//Proceed to checkout
    await page.click("#checkout");

//Fill checkout info
     await page.fill("#first-name", "Katlego");
     await page.fill("#last-name", "Mashilo");
     await page.fill("#postal-code", "2191");
    await page.waitForTimeout(5000);
     await page.click("#continue");

//Verify the expected price is present
    await expect(page.locator(".inventory_item_price")).toContainText(`$${lowestPrice}`);

    await expect(page.locator(".inventory_item_price")).toHaveText(`$${lowestPrice.toFixed(2)}`);

//Finish Btn checkout
    await page.click("#finish");

//Validate success message
      await expect(page.locator(".complete-header"))
      .toHaveText(/thank you for your order!?/i);
});

