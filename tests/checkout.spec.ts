import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

import { env } from '../utils/EnvHelper';

import checkoutData from '../testData/checkoutData.json';

test.describe('SauceDemo Checkout Flow', () => {
  test('Complete end-to-end checkout flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const completePage = new CheckoutCompletePage(page);

    await page.goto(env.baseUrl);

    // Login
    await loginPage.login(
      env.username,
      env.password
    );

    // Add Product
    await inventoryPage.addBackpackToCart();

    // Verify Remove Button
    await inventoryPage.verifyRemoveButton();

    // Capture Price
    const inventoryPrice =
      await inventoryPage.getProductPrice();

    // Open Cart
    await inventoryPage.goToCart();

    // Verify Cart Price
    await cartPage.verifyPrice(
      inventoryPrice!
    );

    // Checkout
    await cartPage.clickCheckout();

    // Fill Customer Details
    await checkoutPage.enterCheckoutInfo(
      checkoutData.firstName,
      checkoutData.lastName,
      checkoutData.zipCode
    );

    // Finish Order
    await checkoutPage.finishCheckout();

    // Verify Success Message
    await completePage.verifyOrderSuccess();
  });
});