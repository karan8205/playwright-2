import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  cartPrice = '.inventory_item_price';
  checkoutBtn = '#checkout';

  async verifyPrice(expectedPrice: string) {
    const actualPrice =
      await this.page.locator(this.cartPrice).textContent();
    expect(actualPrice?.trim()).toBe(expectedPrice?.trim());
  }

  async clickCheckout() {
    await this.page.click(this.checkoutBtn);
  }
}